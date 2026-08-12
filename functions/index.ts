import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import sendgrid from '@sendgrid/mail';
import * as crypto from 'crypto';

admin.initializeApp();

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY || functions.config().sendgrid?.key;
const FROM_EMAIL = process.env.GUESTHOUSE_EMAIL || functions.config().sendgrid?.from || 'stay@hideawayhaven.co.za';

if (SENDGRID_API_KEY) {
  sendgrid.setApiKey(SENDGRID_API_KEY);
}

export const sendBookingConfirmation = functions.https.onCall(async (data, context) => {
  const email = data.email;
  if (!SENDGRID_API_KEY) {
    console.warn('SendGrid API key not configured; skipping email');
    return { success: true, note: 'no-sendgrid' };
  }
  const msg = {
    to: email,
    from: FROM_EMAIL,
    subject: `Booking confirmation - Hideaway Haven`,
    text: `Thank you for your booking. Details: ${JSON.stringify(data)}`,
    html: `<p>Thank you for your booking.</p><pre>${JSON.stringify(data, null, 2)}</pre>`
  };
  await sendgrid.send(msg);
  return { success: true };
});

// Trigger on new booking to send confirmation
export const onBookingCreated = functions.firestore.document('bookings/{bookingId}').onCreate(async (snap, ctx) => {
  const booking:any = snap.data();
  const email = booking.email;
  console.log('Booking created:', email);
  if (!SENDGRID_API_KEY) {
    console.warn('SendGrid not configured; skipping email');
    return null;
  }
  const msg = {
    to: email,
    from: FROM_EMAIL,
    subject: `Hideaway Haven - Booking Received`,
    text: `Dear ${booking.guestName || 'Guest'},\n\nThank you for your booking. We will process it shortly.\n\nDetails:\nRoom: ${booking.roomId}\nCheck-in: ${booking.checkIn}\nCheck-out: ${booking.checkOut}\nAmount: R${booking.amount || '0'}`,
    html: `<p>Dear ${booking.guestName || 'Guest'},</p><p>Thank you for your booking. We will process it shortly.</p><ul><li>Room: ${booking.roomId}</li><li>Check-in: ${booking.checkIn}</li><li>Check-out: ${booking.checkOut}</li><li>Amount: R${booking.amount || '0'}</li></ul>`
  };
  await sendgrid.send(msg);
  return null;
});

// HTTPS endpoint to create bookings using Admin SDK (bypasses client security rules)
export const createBooking = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).send('');
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const data = req.body || {};
    const { email, roomId, checkIn, checkOut, amount } = data as any;

    if (!email || !roomId || !checkIn || !checkOut || !amount) {
      return res.status(400).json({ success: false, error: 'Missing required booking fields' });
    }

    const checksum = crypto
      .createHash('sha256')
      .update(`${email}|${roomId}|${checkIn}|${checkOut}|${amount}`)
      .digest('hex');

    const bookingsRef = admin.firestore().collection('bookings');
    const existing = await bookingsRef.where('checksum', '==', checksum).limit(1).get();
    if (!existing.empty) {
      return res.json({ success: true, id: existing.docs[0].id, note: 'duplicate' });
    }

    const toSave = { ...data, checksum, createdAt: admin.firestore.FieldValue.serverTimestamp() } as any;
    const docRef = await bookingsRef.add(toSave);
    return res.json({ success: true, id: docRef.id });
  } catch (err) {
    console.error('createBooking error', err);
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});
