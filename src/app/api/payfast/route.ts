import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const amount = Number(body.amount ?? 0);

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: "A valid booking total is required before payment can be initiated.",
        },
        { status: 400 }
      );
    }

    const merchantId = process.env.PAYFAST_MERCHANT_ID;
    const merchantKey = process.env.PAYFAST_MERCHANT_KEY;

    if (!merchantId || !merchantKey) {
      return NextResponse.json(
        {
          success: false,
          error:
            "PayFast is not configured in this environment. Add PAYFAST_MERCHANT_ID and PAYFAST_MERCHANT_KEY to enable the payment redirect.",
        },
        { status: 503 }
      );
    }

    const bookingId = String(body.bookingId ?? "");
    const itemName = String(body.item_name ?? "Hideaway Haven Booking");
    const redirect = new URL("https://sandbox.payfast.co.za/eng/process");

    redirect.searchParams.set("merchant_id", merchantId);
    redirect.searchParams.set("merchant_key", merchantKey);
    redirect.searchParams.set("amount", amount.toFixed(2));
    redirect.searchParams.set("item_name", itemName);

    if (bookingId) {
      redirect.searchParams.set("custom_str1", bookingId);
    }

    return NextResponse.json({
      success: true,
      redirect: redirect.toString(),
    });
  } catch (error) {
    console.error("PayFast redirect failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Payment could not be started. Please try again later.",
      },
      { status: 500 }
    );
  }
}