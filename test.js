import { classifyIntent } from "./services/classifier.js";
import { routeAndRespond } from "./services/router.js";
import { logRoute } from "./utils/logger.js";

async function test() {

  const message = "How do I sort a list in Python?";

  const classification = await classifyIntent(message);

  console.log("Intent:", classification.intent);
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

}

test();