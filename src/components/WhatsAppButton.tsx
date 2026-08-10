import React from 'react';

export default function WhatsAppButton(){
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
  const phone = raw.replace(/\D/g, '');
  if(!phone) return null; // hide button when no number set
  const message = encodeURIComponent('Hello Hideaway Haven, I would like to enquire about accommodation.');
  const href = `https://wa.me/${phone}?text=${message}`;

  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed right-4 bottom-6 z-50">
      <div className="bg-green-600 hover:bg-green-700 p-3 rounded-full text-white shadow-lg flex items-center justify-center w-12 h-12">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M20.52 3.48A11.94 11.94 0 0012 0C5.373 0 .166 4.99.01 11.49a11.8 11.8 0 001.86 6.21L0 24l6.41-1.66a11.94 11.94 0 005.59 1.34c6.627 0 11.834-4.99 11.99-11.49a11.8 11.8 0 00-1.47-5.69z" fill="#fff" opacity="0.04"/>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.149-.671.149-.198.297-.768.967-.942 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.885-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.133-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.074-.149-.671-1.615-.92-2.214-.242-.579-.488-.5-.671-.51l-.571-.01c-.198 0-.52.074-.793.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487  .709.306 1.26.489 1.693.627.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413-.074-.123-.272-.198-.57-.347z" fill="#fff"/>
        </svg>
      </div>
    </a>
  );
}
