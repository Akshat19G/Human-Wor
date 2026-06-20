from __future__ import annotations

import asyncio
import json
import re
from typing import AsyncIterator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel


ROBOTIC_PHRASES = {
    "in today's fast-paced world": "today",
    "it is important to note that": "",
    "it is worth noting that": "",
    "delve into": "look at",
    "utilize": "use",
    "furthermore": "also",
    "moreover": "plus",
    "in conclusion": "ultimately",
    "as an ai language model": "",
    "plays a crucial role": "matters",
    "a myriad of": "many",
    "leverage": "use",
    "facilitate": "help",
}


class HumanizeRequest(BaseModel):
    text: str = ""


app = FastAPI(title="HumanWor API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


def sentences(text: str) -> list[str]:
    return [part.strip() for part in re.findall(r"[^.!?]+[.!?]+|[^.!?]+$", re.sub(r"\s+", " ", text)) if part.strip()]


def word_count(text: str) -> int:
    return len(text.strip().split()) if text.strip() else 0


def analyze(text: str) -> dict:
    parts = sentences(text)
    starts = [re.sub(r"^[^a-zA-Z]+", "", part).split(" ")[0].lower() for part in parts if part]
    repeated = sum(1 for index, start in enumerate(starts[1:], 1) if start == starts[index - 1])
    patterns = set()
    lower = text.lower()

    if any(phrase in lower for phrase in ROBOTIC_PHRASES):
        patterns.add("Robotic phrasing")
    if repeated:
        patterns.add("Repeated sentence openings")
    if any(word_count(part) > 32 for part in parts):
        patterns.add("Overlong sentences")
    if re.search(r"\b(is|are|was|were|be|been|being)\s+\w+ed\b", text, re.I):
        patterns.add("Passive construction")

    words = word_count(text)
    average = words / len(parts) if parts else 0
    robotic_score = min(100, round(len(patterns) * 17 + repeated * 8 + max(0, average - 22) * 1.4))
    readability = max(1, min(100, round(92 - abs(average - 17) * 2.2 - robotic_score * 0.18)))

    return {
        "words": words,
        "characters": len(text),
        "sentences": len(parts),
        "roboticScore": robotic_score,
        "readabilityScore": readability,
        "repeatedStarts": repeated,
        "averageSentenceLength": round(average, 1),
        "detectedPatterns": sorted(patterns),
    }


def humanize_sentence(sentence: str) -> str:
    rewritten = sentence.strip()
    for phrase, replacement in ROBOTIC_PHRASES.items():
        rewritten = re.sub(rf"\b{re.escape(phrase)}\b", replacement, rewritten, flags=re.I)
    rewritten = re.sub(r"\bin order to\b", "to", rewritten, flags=re.I)
    rewritten = re.sub(r"\bdue to the fact that\b", "because", rewritten, flags=re.I)
    rewritten = re.sub(r"\bdo not\b", "don't", rewritten, flags=re.I)
    rewritten = re.sub(r"\bit is\b", "it's", rewritten, flags=re.I)
    rewritten = re.sub(r"\s+", " ", rewritten).strip(" ,")
    if not rewritten:
        return ""
    rewritten = rewritten[0].upper() + rewritten[1:]
    return rewritten if rewritten[-1] in ".!?" else f"{rewritten}."


def humanize(text: str) -> str:
    paragraphs = [paragraph.strip() for paragraph in re.split(r"\n{2,}", text.strip()) if paragraph.strip()]
    return "\n\n".join(" ".join(filter(None, (humanize_sentence(item) for item in sentences(paragraph)))) for paragraph in paragraphs)


async def event_stream(text: str) -> AsyncIterator[str]:
    output = humanize(text[:12000])
    yield f"event: meta\ndata: {json.dumps(analyze(text))}\n\n"
    for token in re.findall(r"\S+\s*", output):
        yield f"event: token\ndata: {json.dumps(token)}\n\n"
        await asyncio.sleep(min(0.028, 0.006 + len(token) / 1000))
    yield "event: done\ndata: true\n\n"


@app.post("/humanize")
async def humanize_endpoint(payload: HumanizeRequest) -> StreamingResponse:
    return StreamingResponse(event_stream(payload.text), media_type="text/event-stream")
