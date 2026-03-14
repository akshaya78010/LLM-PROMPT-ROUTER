import { groq } from "../index.js";
import { EXPERT_PROMPTS } from "../config/prompts.js";

export async function routeAndRespond(message, intent) {

  const expertPrompt = EXPERT_PROMPTS[intent];

  if (!expertPrompt) {
    return "I'm not sure how to help with that.";
  }

  try {

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: expertPrompt },
        { role: "user", content: message }
      ],
      temperature: 0.7
    });

    return response.choices[0].message.content;

  } catch (error) {

    console.error("Router Error:", error);

    return "Error generating response.";

  }
}