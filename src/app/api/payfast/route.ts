import { NextResponse } from "next/server";

export async function POST(req: Request) {

  const body = await req.json();

  const amount = body.amount;

  return NextResponse.json({
    success: true,
    redirect:
      `https://sandbox.payfast.co.za/eng/process?amount=${amount}`
  });
}