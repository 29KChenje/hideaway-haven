import { NextResponse } from "next/server";
import OpenAI from "openai";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    const body = await req.json();
    const message = String(body.message || "").trim();

    if (!message) {
      return NextResponse.json({ success: false, error: "Please enter a message." }, { status: 400 });
    }

    // Local fallback responses for common queries when OpenAI is not configured
    const localKnowledge: Record<string, string> = {
      rooms: "We offer Deluxe Queen Room, Executive King Room and a Luxury Suite. You can view details and images on the Rooms page or start booking from there.",
      breakfast: "Yes — we offer an optional breakfast package charged per night. You can add it on the booking page.",
      airport: "Yes — airport transfers are available for an additional fee. Select 'Airport Transfer' in the booking extras.",
      attractions: "Nearby attractions include Table Mountain, Lion's Head, Signal Hill, Clifton and Camps Bay beaches, and the Cape Winelands for wine tours.",
      booking: "You can make a booking via our booking page. Choose dates, select a room, provide guest info and confirm payment.",
      tours: "We recommend Cape Town city tours and full-day wine tours in Stellenbosch and Franschhoek. Please contact us for tailored experiences.",
    };

    const lc = message.toLowerCase();
    if (!apiKey) {
      // Try to match user intent for local fallback
      if (lc.includes("room") || lc.includes("rooms")) return NextResponse.json({ success: true, reply: localKnowledge.rooms });
      if (lc.includes("breakfast")) return NextResponse.json({ success: true, reply: localKnowledge.breakfast });
      if (lc.includes("airport") || lc.includes("transfer")) return NextResponse.json({ success: true, reply: localKnowledge.airport });
      if (lc.includes("attraction") || lc.includes("table mountain") || lc.includes("beach")) return NextResponse.json({ success: true, reply: localKnowledge.attractions });
      if (lc.includes("book") || lc.includes("booking")) return NextResponse.json({ success: true, reply: localKnowledge.booking });
      if (lc.includes("tour")) return NextResponse.json({ success: true, reply: localKnowledge.tours });

      // Generic fallback when no api key
      return NextResponse.json({ success: false, error: "The AI concierge is temporarily unavailable. Please try again or use the booking page." }, { status: 503 });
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
- We are familiar with Cape Town attractions including Table Mountain, Lion’s Head, Signal Hill, the Twelve Apostles, beaches, wine tours, Franschhoek, and nearby attractions

Be warm, knowledgeable, and concise. Never invent room availability, prices, or bookings. Never claim a booking has been made unless the booking API confirms it. If you are unsure, say so and direct the guest to contact the property or continue via the booking page. Always guide guests toward booking through the official process when they are ready.
`,
      input: message,
    });

    return NextResponse.json({ success: true, reply: String(response.output_text || "I’m here to help you plan your Hideaway Haven stay.") });
  } catch (error) {
    console.error("AI Concierge error:", error);
    return NextResponse.json({ success: false, error: "Sorry, the AI Concierge is temporarily unavailable. Please try again shortly." }, { status: 500 });
  }
}
