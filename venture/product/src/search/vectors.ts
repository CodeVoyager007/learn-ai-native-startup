/** Turning text into numbers, and comparing them. The numbers come from Cloudflare's bge-m3. */
export const EMBEDDING_MODEL = "@cf/baai/bge-m3";
export const DIMENSIONS = 1024;
/** The model takes up to 100 texts at once. */
export const BATCH = 50;

/** One list of numbers for each text, in the same order. */
export type Embedder = (texts: readonly string[]) => Promise<number[][]>;

export function checked(vectors: unknown, count: number): number[][] {
  if (!Array.isArray(vectors) || vectors.length !== count) throw new Error("the embedding model gave another number of answers");
  for (const vector of vectors) {
    if (!Array.isArray(vector) || vector.length !== DIMENSIONS || !vector.every(Number.isFinite)) throw new Error("the embedding model gave a wrong answer");
  }
  return vectors as number[][];
}

/** 1 means the same direction, so nearly the same meaning. 0 means unrelated. */
export function similarity(a: readonly number[], b: readonly number[]): number {
  let dot = 0, lengthA = 0, lengthB = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
    lengthA += a[i] * a[i];
    lengthB += b[i] * b[i];
  }
  return lengthA === 0 || lengthB === 0 ? 0 : dot / Math.sqrt(lengthA * lengthB);
}
