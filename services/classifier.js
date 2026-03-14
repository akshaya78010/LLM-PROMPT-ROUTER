import { groq } from "../index.js";

export async function classifyIntent(message) {

  const prompt = `
Classify the user's intent.

Possible intents:
code
data
writing
career
unclear

Return ONLY JSON:

{
 "intent": "label",
 "confidence": number
}

User message:
"${message}"
`;

  try {

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: "You classify user intent." },
        { role: "user", content: prompt }
      ],
      temperature: 0
    });

    const text = response.choices[0].message.content;

    const parsed = JSON.parse(text);

    return parsed;

  } catch (error) {

    console.error("Classifier Error:", error);

    return {
      intent: "unclear",
      confidence: 0
    };

  }
}