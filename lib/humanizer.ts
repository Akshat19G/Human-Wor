export type HumanizerMetrics = {
  words: number;
  characters: number;
  sentences: number;
  roboticScore: number;
  readabilityScore: number;
  repeatedStarts: number;
  averageSentenceLength: number;
  detectedPatterns: string[];
};

export type HumanizerResult = {
  output: string;
  metrics: HumanizerMetrics;
};

const roboticPhrases: Record<string, string> = {
  "in today's fast-paced world": "today",
  "it is important to note that": "",
  "it is worth noting that": "",
  "delve into": "look at",
  "utilize": "use",
  "furthermore": "also",
  "moreover": "plus",
  "in conclusion": "ultimately",
  "as an ai language model": "",
  "this essay will": "this piece will",
  "plays a crucial role": "matters",
  "a myriad of": "many",
  "seamlessly": "smoothly",
  "robust": "solid",
  "leverage": "use",
  "facilitate": "help",
  "therefore": "so"
};

const softTransitions = [
  "What makes this work is",
  "The useful part is",
  "In practice,",
  "That matters because",
  "A more natural way to say it is",
  "The point is"
];

const sentenceOpeners = [
  "The",
  "This",
  "It",
  "That",
  "These",
  "Those",
  "In",
  "As",
  "When"
];

function hashText(text: string): number {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .trim()
    .match(/[^.!?]+[.!?]+|[^.!?]+$/g)
    ?.map((sentence) => sentence.trim())
    .filter(Boolean) ?? [];
}

function splitParagraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function countWords(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function sentenceStart(sentence: string): string {
  return sentence.replace(/^[^a-zA-Z]+/, "").split(/\s+/)[0]?.toLowerCase() ?? "";
}

function preserveCapitalization(original: string, replacement: string): string {
  if (!original || !replacement) {
    return replacement;
  }
  return original[0] === original[0].toUpperCase()
    ? replacement.charAt(0).toUpperCase() + replacement.slice(1)
    : replacement;
}

function replaceRoboticPhrases(sentence: string): string {
  let rewritten = sentence;
  for (const [phrase, replacement] of Object.entries(roboticPhrases)) {
    const pattern = new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi");
    rewritten = rewritten.replace(pattern, (match) => preserveCapitalization(match, replacement));
  }
  return rewritten.replace(/\s+,/g, ",").replace(/\s{2,}/g, " ").trim();
}

function simplifySentence(sentence: string): string {
  return sentence
    .replace(/\bthat is designed to\b/gi, "that")
    .replace(/\bthat are designed to\b/gi, "that")
    .replace(/\bin order to\b/gi, "to")
    .replace(/\bdue to the fact that\b/gi, "because")
    .replace(/\bwith regard to\b/gi, "about")
    .replace(/\ba significant number of\b/gi, "many")
    .replace(/\bthe process of\b/gi, "")
    .replace(/\bcan be able to\b/gi, "can")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function makeContractions(sentence: string): string {
  return sentence
    .replace(/\bdo not\b/gi, "don't")
    .replace(/\bdoes not\b/gi, "doesn't")
    .replace(/\bcannot\b/gi, "can't")
    .replace(/\bwill not\b/gi, "won't")
    .replace(/\bit is\b/gi, "it's")
    .replace(/\bthat is\b/gi, "that's")
    .replace(/\bthere is\b/gi, "there's")
    .replace(/\bthey are\b/gi, "they're")
    .replace(/\bwe are\b/gi, "we're")
    .replace(/\byou are\b/gi, "you're");
}

function trimMechanicalEnding(sentence: string): string {
  return sentence
    .replace(/,\s*which can help to create a better overall experience/gi, "")
    .replace(/,\s*making it a valuable solution for users/gi, "")
    .replace(/,\s*in a variety of contexts/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function varyStructure(sentence: string, index: number, seed: number, previousStart?: string): string {
  const start = sentenceStart(sentence);
  const wordCount = countWords(sentence);
  const shouldShiftOpener =
    previousStart && start === previousStart && sentenceOpeners.includes(start[0]?.toUpperCase() + start.slice(1));

  if (shouldShiftOpener && wordCount > 9) {
    const transition = softTransitions[(seed + index) % softTransitions.length];
    return `${transition} ${sentence.charAt(0).toLowerCase()}${sentence.slice(1)}`;
  }

  if (wordCount > 30) {
    const commaIndex = sentence.indexOf(", ");
    if (commaIndex > 18 && commaIndex < sentence.length - 18) {
      const first = sentence.slice(0, commaIndex).trim();
      const second = sentence.slice(commaIndex + 2).trim();
      return `${first}. ${second.charAt(0).toUpperCase()}${second.slice(1)}`;
    }
  }

  if (index > 0 && index % 4 === 0 && wordCount > 8) {
    const transition = softTransitions[(seed + index * 3) % softTransitions.length];
    return `${transition} ${sentence.charAt(0).toLowerCase()}${sentence.slice(1)}`;
  }

  return sentence;
}

function humanizeSentence(sentence: string, index: number, seed: number, previousStart?: string): string {
  const punctuation = /[.!?]$/.test(sentence) ? "" : ".";
  let rewritten = sentence.trim();
  rewritten = replaceRoboticPhrases(rewritten);
  rewritten = simplifySentence(rewritten);
  rewritten = makeContractions(rewritten);
  rewritten = trimMechanicalEnding(rewritten);
  rewritten = varyStructure(rewritten, index, seed, previousStart);
  rewritten = rewritten.replace(/\s+([.!?])/g, "$1").replace(/\s{2,}/g, " ").trim();

  if (!rewritten) {
    return "";
  }

  rewritten = rewritten.charAt(0).toUpperCase() + rewritten.slice(1);
  return /[.!?]$/.test(rewritten) ? rewritten : `${rewritten}${punctuation || "."}`;
}

function stitchParagraph(sentences: string[], seed: number): string {
  const rewritten: string[] = [];
  for (let index = 0; index < sentences.length; index += 1) {
    const current = humanizeSentence(
      sentences[index],
      index,
      seed,
      rewritten.length ? sentenceStart(rewritten[rewritten.length - 1]) : undefined
    );
    if (current) {
      rewritten.push(current);
    }
  }
  return rewritten.join(" ");
}

export function analyzeText(text: string): HumanizerMetrics {
  const sentences = splitSentences(text);
  const words = countWords(text);
  const starts = sentences.map(sentenceStart).filter(Boolean);
  const repeatedStarts = starts.filter((start, index) => index > 0 && start === starts[index - 1]).length;
  const detectedPatterns = new Set<string>();
  const lower = text.toLowerCase();

  Object.keys(roboticPhrases).forEach((phrase) => {
    if (lower.includes(phrase)) {
      detectedPatterns.add("Robotic phrasing");
    }
  });

  if (repeatedStarts > 0) {
    detectedPatterns.add("Repeated sentence openings");
  }

  if (sentences.some((sentence) => countWords(sentence) > 32)) {
    detectedPatterns.add("Overlong sentences");
  }

  if (/\b(is|are|was|were|be|been|being)\s+\w+ed\b/i.test(text)) {
    detectedPatterns.add("Passive construction");
  }

  if (/\badditionally|furthermore|moreover|therefore|in conclusion\b/i.test(text)) {
    detectedPatterns.add("Mechanical transitions");
  }

  const averageSentenceLength = sentences.length ? words / sentences.length : 0;
  const roboticScore = Math.min(
    100,
    Math.round(
      detectedPatterns.size * 17 +
        repeatedStarts * 8 +
        Math.max(0, averageSentenceLength - 22) * 1.4
    )
  );
  const readabilityScore = Math.max(
    1,
    Math.min(100, Math.round(92 - Math.abs(averageSentenceLength - 17) * 2.2 - roboticScore * 0.18))
  );

  return {
    words,
    characters: text.length,
    sentences: sentences.length,
    roboticScore,
    readabilityScore,
    repeatedStarts,
    averageSentenceLength: Math.round(averageSentenceLength * 10) / 10,
    detectedPatterns: Array.from(detectedPatterns)
  };
}

export function humanizeText(text: string): HumanizerResult {
  const clean = text.trim();
  if (!clean) {
    return {
      output: "",
      metrics: analyzeText("")
    };
  }

  const seed = hashText(clean);
  const paragraphs = splitParagraphs(clean);
  const output = paragraphs
    .map((paragraph, paragraphIndex) => {
      const sentences = splitSentences(paragraph);
      return stitchParagraph(sentences, seed + paragraphIndex * 101);
    })
    .join("\n\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return {
    output,
    metrics: analyzeText(clean)
  };
}
