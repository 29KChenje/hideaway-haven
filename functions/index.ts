import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import sendgrid from '@sendgrid/mail';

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
