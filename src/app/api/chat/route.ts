import { NextResponse } from "next/server";
import OpenAI from "openai";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      console.error("OPENAI_API_KEY is not configured.");
      return NextResponse.json(
        {
          success: false,
          error: "The AI concierge is temporarily unavailable because the service is not configured yet.",
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const message = String(body.message || "").trim();

    if (!message) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter a message.",
        },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });
    const response = await openai.responses.create({
      model: "gpt-4o-mini",
      instructions: `You are Hideaway Haven’s dedicated AI concierge for our boutique B&B and guest house in Cape Town, South Africa.

Your job is to help guests with:
- choosing among our rooms
- explaining room features and amenities
- understanding our booking process and services
- suggesting airport transfers and local transport
- recommending Cape Town attractions, wine tours, and nearby experiences
- helping guests plan their stay in and around Cape Town

Use only the real information about Hideaway Haven that is available in the project context:
- Hideaway Haven is a B&B/guest house in Cape Town
- We offer Deluxe Queen Room, Executive King Room, and Luxury Suite
- Guests can book online through the booking flow
- We provide amenities such as breakfast, airport transfers, and tour arrangements
- We are familiar with Cape Town attractions including Table Mountain, Lion’s Head, Signal Hill, the Twelve Apostles, beaches, wine tours, Franchhoek, and nearby attractions

Be warm, knowledgeable, and concise. Never invent room availability, prices, or bookings. Never claim a booking has been made unless the booking API confirms it. If you are unsure, say so and direct the guest to contact the property or continue via the booking page. Always guide guests toward booking through the official process when they are ready.
`,
      input: message,
    });

    return NextResponse.json({
      success: true,
      reply: String(response.output_text || "I’m here to help you plan your Hideaway Haven stay.")
    });
  } catch (error) {
    console.error("AI Concierge error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Sorry, the AI Concierge is temporarily unavailable. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
