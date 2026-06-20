"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Clipboard,
  Download,
  Eraser,
  FileText,
  RefreshCcw,
  Sparkles,
  Wand2
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { analyzeText, type HumanizerMetrics } from "@/lib/humanizer";

const sampleText =
  "In today's fast-paced world, artificial intelligence plays a crucial role in helping businesses create content efficiently. Furthermore, it is important to note that AI-generated writing can sometimes feel repetitive, overly formal, and disconnected from the reader. This tool is designed to improve clarity, preserve meaning, and make the message more natural.";

function countWords(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function parseServerEvent(raw: string): { event: string; data: string } | null {
  const event = raw.match(/^event:\s*(.+)$/m)?.[1];
  const data = raw.match(/^data:\s*(.+)$/m)?.[1];
  return event && data ? { event, data } : null;
}

export function HumanizerWorkspace() {
  const [input, setInput] = useState(sampleText);
  const [output, setOutput] = useState("");
  const [metrics, setMetrics] = useState<HumanizerMetrics>(() => analyzeText(sampleText));
  const [isHumanizing, setIsHumanizing] = useState(false);
  const [copied, setCopied] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const inputStats = useMemo(
    () => ({
      words: countWords(input),
      characters: input.length
    }),
    [input]
  );

  useEffect(() => {
    abortRef.current?.abort();

    if (!input.trim()) {
      setOutput("");
      setMetrics(analyzeText(""));
      setIsHumanizing(false);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = window.setTimeout(async () => {
      setIsHumanizing(true);
      setOutput("");

      try {
        const response = await fetch("/api/humanize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: input }),
          signal: controller.signal
        });

        const reader = response.body?.getReader();
        if (!reader) {
          return;
        }

        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) {
            break;
          }

          buffer += decoder.decode(value, { stream: true });
          const packets = buffer.split("\n\n");
          buffer = packets.pop() ?? "";

          for (const packet of packets) {
            const parsed = parseServerEvent(packet);
            if (!parsed) {
              continue;
            }

            if (parsed.event === "meta") {
              setMetrics(JSON.parse(parsed.data));
            }

            if (parsed.event === "token") {
              setOutput((current) => `${current}${JSON.parse(parsed.data)}`);
            }
          }
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setOutput("HumanWor could not process that text. Try again with a shorter passage.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsHumanizing(false);
        }
      }
    }, 180);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [input]);

  async function copyOutput() {
    if (!output) {
      return;
    }
    await navigator.clipboard.writeText(output);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  function downloadOutput() {
    if (!output) {
      return;
    }
    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "humanwor-output.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function regenerate() {
    setInput((current) => `${current.trim()}\n`);
    window.setTimeout(() => setInput((current) => current.trim()), 20);
  }

  return (
    <section className="workspace" id="workspace" aria-label="Humanizer workspace">
      <div className="editor-grid">
        <motion.div
          className="editor-panel glass"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="panel-head">
            <div className="panel-title">
              <FileText size={16} />
              Input
            </div>
            <div className="panel-actions">
              <button
                className="icon-button"
                type="button"
                aria-label="Clear input"
                title="Clear input"
                onClick={() => setInput("")}
              >
                <Eraser size={17} />
              </button>
            </div>
          </div>
          <textarea
            className="editor-textarea"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Paste AI-generated text here..."
            spellCheck
          />
          <div className="stats-row">
            <span>{inputStats.words} words</span>
            <span>{inputStats.characters} characters</span>
            <span className="signal-pill">
              <span className="signal-dot" />
              Live analysis
            </span>
          </div>
        </motion.div>

        <motion.div
          className="editor-panel glass"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          <div className="panel-head">
            <div className="panel-title">
              <Wand2 size={16} />
              Humanized Output
            </div>
            <div className="panel-actions">
              <button
                className="icon-button"
                type="button"
                aria-label="Regenerate output"
                title="Regenerate output"
                onClick={regenerate}
              >
                <RefreshCcw size={17} />
              </button>
              <button
                className="icon-button"
                type="button"
                aria-label="Copy output"
                title="Copy output"
                onClick={copyOutput}
              >
                <Clipboard size={17} />
              </button>
              <button
                className="icon-button"
                type="button"
                aria-label="Download output"
                title="Download output"
                onClick={downloadOutput}
              >
                <Download size={17} />
              </button>
            </div>
          </div>
          <div className="output">
            <AnimatePresence mode="wait">
              {output ? (
                <motion.div
                  key="output"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {output}
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ color: "rgba(255,255,255,0.38)" }}
                >
                  HumanWor will write here as soon as you paste text.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="stats-row">
            <span className="signal-pill">
              <Sparkles size={14} />
              {isHumanizing ? "Humanizing" : copied ? "Copied" : "Ready"}
            </span>
            <span>AI pattern {metrics.roboticScore}%</span>
            <span>Readability {metrics.readabilityScore}%</span>
            <span>{metrics.detectedPatterns[0] ?? "Natural flow"}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
