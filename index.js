import { Agent, run, tool } from "@openai/agents";
import "dotenv/config";

const historyTutorAgent = new Agent({
  name: "History Tutor",
  instructions:
    "You provide assistance with historical queries. Explain important events and context clearly.",
});

const mathTutorAgent = new Agent({
  name: "Math Tutor",
  instructions:
    "You provide help with math problems. Explain your reasoning at each step and include examples",
});

const triageAgent = new Agent({
  name: "Triage agent",
  instructions:
    "You determine which agent to use based on the user's homework question",
  handoffs: [mathTutorAgent, historyTutorAgent],
});

async function main() {
  const result = await run(triageAgent, "what is the capital of India");
  console.log(result.finalOutput);
}

main().catch((err) => console.error(err));
