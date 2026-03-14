import readline from "readline";

import { classifyIntent } from "./services/classifier.js";
import { routeAndRespond } from "./services/router.js";
import { logRoute } from "./utils/logger.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\n🚀 AI Prompt Router Started");
console.log("Type 'exit' to quit\n");

function askQuestion() {

  rl.question("Ask something:\n> ", async (message) => {

    if (message.toLowerCase() === "exit") {
      console.log("Goodbye 👋");
      rl.close();
      return;
    }

    try {

      const classification = await classifyIntent(message);

      console.log("\nIntent:", classification.intent);
      console.log("Confidence:", classification.confidence);

      const response = await routeAndRespond(
        message,
        classification.intent
      );

      console.log("\nAI Response:\n");
      console.log(response);

      logRoute({
        intent: classification.intent,
        confidence: classification.confidence,
        user_message: message,
        response: response
      });

    } catch (error) {

      console.error("System Error:", error);

    }

    console.log("\n-----------------------------\n");

    askQuestion();

  });

}

askQuestion();