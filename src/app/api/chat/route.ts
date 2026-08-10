import OpenAI from "openai";
import { NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",

      messages: [
        {
          role: "system",
          content: `
You are Hideaway Haven AI Concierge.

You help guests with:

- room bookings
- Cape Town attractions
- property facilities
- transport information
- recommendations

Property features:
- Self catering
- Braai area
- Fireplace
- Swimming pool
- Airport transfers
- Room service
- Cleaning services

Recommend local attractions such as:
- Table Mountain
- Lion's Head
- Signal Hill
- Twelve Apostles
- Cape Town beaches
- Franschhoek wine lands

Always answer professionally and warmly.
`
        },

        {
          role: "user",
          content: message
        }
      ]
    });

    return NextResponse.json({
      success: true,
      reply: response.choices[0].message.content,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json({
      success: false,
      reply: "AI service is temporarily unavailable.",
    });
  }
}