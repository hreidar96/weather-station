import OpenAI from "openai";

let client: OpenAI | null = null;

// Lazy singleton so a missing OPENAI_API_KEY fails at request time
// (where it can be caught) instead of crashing module evaluation/build.
export default function getOpenAI(): OpenAI {
  if (!client) {
    client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return client;
}
