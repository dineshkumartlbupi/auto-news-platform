import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function generateSummary({ title, rawSummary }) {
  const prompt = `
You are a professional news editor.

Summarize the following news clearly in 3-4 sentences.
Use neutral tone. No opinions. No source names.

Title:
${title}

Content:
${rawSummary}
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3
  });

  return response.choices[0].message.content.trim();
}
