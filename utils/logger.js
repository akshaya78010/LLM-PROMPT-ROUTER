import fs from "fs";

export function logRoute(data) {

  const logLine = JSON.stringify(data) + "\n";

  fs.appendFileSync("logs/route_log.jsonl", logLine);

}