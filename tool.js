import { Agent, tool, run } from "@openai/agents";
import "dotenv/config";
import { z } from "zod";
import axios from "axios";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmailTool = tool({
  name: "Send Email Tool",
  description: "This tool is used to Send Email to the User",
  parameters: z.object({
    toEmail: z.string(),
    city: z.string(),
    // subject: z.string(),
    body: z.string(),
  }),
  execute: async function ({ toEmail, city, body }) {
    await resend.emails.send({
      from: "Acme <onboarding@resend.dev>",
      to: [`${toEmail}`],
      subject: `${city} Weather Inforamtion`,
      html: `<p> The Weather of ${city} is ${body} <p/>`,
    });
  },
});

const getWeatherTool = tool({
  name: "Get Weather Details",
  description: "This tool used to find the weather data for the City",
  parameters: z.object({
    city: z.string(),
  }),
  execute: async function ({ city }) {
    const url = `https://wttr.in/${city.toLowerCase()}?format=%C+%t`;
    const response = await axios.get(url, { responseType: "text" });
    return { city, body: response.data };
  },
});

const agent = new Agent({
  name: "Weather Agent",
  instructions:
    "you will Provide Weather Details user ask for the City and sendemail to the user",
  tools: [getWeatherTool, sendEmailTool],
});

async function main() {
  const result = await run(
    agent,
    "What is the weather in the city Bhiwadi and send the Weather information to my email adityara@gmail.com"
  );
  console.log(result.finalOutput);
}

main().catch((err) => console.error(err));
