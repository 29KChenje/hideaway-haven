import { NextResponse } from 'next/server';
import { addDoc, collection } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../../../lib/firebase';

export async function POST(req: Request) {
  try {
    if(!isFirebaseConfigured() || !db) return NextResponse.json({ success: false, error: 'Firebase not configured. Copy .env.example to .env.local and set your keys.' }, { status: 500 });
    const data = await req.json();
    const email = data.email;
    if(!email) return NextResponse.json({ success: false, error: 'Email required' }, { status: 400 });

    await addDoc(collection(db, 'subscribers'), { email, createdAt: new Date().toISOString() });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
