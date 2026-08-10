import { NextResponse } from 'next/server';
import { addDoc, collection } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../../../lib/firebase';

export async function POST(req: Request) {
  try {
    if(!isFirebaseConfigured()) return NextResponse.json({ success: false, error: 'Firebase not configured. Copy .env.example to .env.local and set your keys.' }, { status: 500 });
    const data = await req.json();
    const booking = {
      guestName: data.guestName,
      email: data.email,
      phone: data.phone || '',
      roomId: data.roomId,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      guests: Number(data.guests || 1),
      extras: data.extras || [],
      amount: Number(data.amount || 0),
      paymentStatus: 'pending',
      bookingStatus: 'requested',
      createdAt: new Date().toISOString()
    };
    
    if (!db) {
      return NextResponse.json({
        success: false,
        message: "Database not configured",
      });
    }

    const ref = await addDoc(collection(db, 'bookings'), booking);
    
    console.log("Booking:", data);
    
    return NextResponse.json({
      success: true,
      bookingId: Date.now(),
    });
    return NextResponse.json({ success: true, bookingId: ref.id, booking });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
