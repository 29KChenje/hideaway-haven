import { NextResponse } from 'next/server';
import { doc, updateDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';

export async function POST(req: Request) {
  try {
    if(!isFirebaseConfigured() || !db) return NextResponse.json({ success: false, error: 'Firebase not configured. Copy .env.example to .env.local and set your keys.' }, { status: 500 });
    const data = await req.json();
    // Expect { bookingId, paymentStatus }
    if (!data.bookingId) return NextResponse.json({ success: false, error: 'bookingId required' }, { status: 400 });
    const ref = doc(db, 'bookings', data.bookingId);
    await updateDoc(ref, { paymentStatus: data.paymentStatus || 'paid', bookingStatus: data.bookingStatus || 'confirmed' });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
