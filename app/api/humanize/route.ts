import { humanizeText } from "@/lib/humanizer";

export const runtime = "nodejs";

type RequestBody = {
  text?: string;
};

function streamText(payload: string, meta: unknown): Response {
  const encoder = new TextEncoder();
  const tokens = payload.match(/\S+\s*/g) ?? [];

  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(encoder.encode(`event: meta\ndata: ${JSON.stringify(meta)}\n\n`));

      for (const token of tokens) {
        controller.enqueue(encoder.encode(`event: token\ndata: ${JSON.stringify(token)}\n\n`));
        await new Promise((resolve) => setTimeout(resolve, Math.min(28, 6 + token.length)));
      }

      controller.enqueue(encoder.encode("event: done\ndata: true\n\n"));
      controller.close();
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive"
    }
  });
}

export async function POST(request: Request): Promise<Response> {
  const body = (await request.json().catch(() => ({}))) as RequestBody;
  const text = body.text?.slice(0, 12000) ?? "";
  const result = humanizeText(text);
  return streamText(result.output, result.metrics);
}
