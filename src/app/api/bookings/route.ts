import { NextResponse } from "next/server";
import { addDoc, collection, query, where, getDocs } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import crypto from "crypto";

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function normalizeExtras(value: unknown) {
  if (!value || typeof value !== "object") return {};

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).map(([key, item]) => [key, Boolean(item)])
  );
}

export async function POST(req: Request) {
  try {
    if (!isFirebaseConfigured() || !db) {
      return NextResponse.json(
        {
          success: false,
          error: "Firebase is not configured. Add the required Firebase environment variables before saving bookings.",
        },
        { status: 503 }
      );
    }

    const data = await req.json();
    const guestName = String(data.guestName ?? "").trim();
    const email = String(data.email ?? "").trim();
    const phone = String(data.phone ?? "").trim();
    const roomId = String(data.roomId ?? "").trim();
    const checkIn = String(data.checkIn ?? "").trim();
    const checkOut = String(data.checkOut ?? "").trim();
    const amount = Number(data.amount ?? 0);
    const service = String(data.service ?? "Accommodation Only").trim();
    const extras = normalizeExtras(data.extras);
    const guests = Number(data.guests ?? 1);

    if (!guestName || !email || !phone || !roomId || !checkIn || !checkOut) {
      return NextResponse.json(
        {
          success: false,
          error: "Please complete all guest details and reservation dates before submitting.",
        },
        { status: 400 }
      );
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: "A valid booking total is required before payment can be initiated.",
        },
        { status: 400 }
      );
    }

    const checksumSource = `${guestName}|${email}|${roomId}|${checkIn}|${checkOut}|${amount}`;
    const checksum = crypto.createHash("sha256").update(checksumSource).digest("hex");

    const booking = {
      guestName,
      email,
      phone,
      roomId,
      checkIn,
      checkOut,
      guests: Number.isFinite(guests) && guests > 0 ? guests : 1,
      extras,
      service,
      amount,
      checksum,
      paymentStatus: "pending",
      bookingStatus: "requested",
      createdAt: new Date().toISOString(),
      bookingDate: formatDate(new Date()),
    };
    // If an admin-backed Cloud Function URL is provided, forward the booking there
    const functionsBase = process.env.FIREBASE_FUNCTIONS_BASE_URL;
    if (functionsBase) {
      try {
        const resp = await fetch(`${functionsBase.replace(/\/+$/, "")}/createBooking`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(booking),
        });

        const payload = await resp.json();
        if (!resp.ok) {
          console.error("Functions createBooking error:", payload);
          return NextResponse.json({ success: false, error: payload?.error || 'Functions error' }, { status: resp.status });
        }

        return NextResponse.json({ success: true, bookingId: payload.id, note: payload.note ?? null });
      } catch (err) {
        console.error("Error forwarding to createBooking function:", err);
        // fallthrough to client SDK path below
      }
    }

    // Prevent duplicate bookings: search for an existing booking with the same checksum
    try {
      const bookingsRef = collection(db, "bookings");
      const q = query(bookingsRef, where("checksum", "==", checksum));
      const snap = await getDocs(q);

      if (!snap.empty) {
        const existing = snap.docs[0];
        return NextResponse.json({
          success: true,
          bookingId: existing.id,
          booking: existing.data(),
          note: "duplicate",
        });
      }

      const ref = await addDoc(collection(db, "bookings"), booking);

      return NextResponse.json({
        success: true,
        bookingId: ref.id,
        booking,
      });
    } catch (err) {
      console.error("Error saving booking:", err);
      return NextResponse.json(
        {
          success: false,
          error: err instanceof Error ? err.message : String(err),
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Booking save failed:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? `Booking couldn't be saved: ${error.message}`
            : "Booking couldn't be saved. Please try again.",
      },
      { status: 500 }
    );
  }
}
