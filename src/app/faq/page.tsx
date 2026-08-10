import React from 'react';

const faqItems = [
  { q: 'What time is check-in?', a: 'Check-in is from 14:00. Early check-in subject to availability.' },
  { q: 'Is breakfast included?', a: 'Breakfast can be added as an extra or included with select rates.' },
  { q: 'Do you offer airport transfers?', a: 'Yes — available on request for a fee.' }
];

export default function FAQ(){
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">FAQ</h1>
      <div className="mt-6 space-y-4">
        {faqItems.map(f=> (
          <details key={f.q} className="bg-white p-4 rounded shadow">
            <summary className="font-semibold">{f.q}</summary>
            <p className="mt-2 text-gray-700">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
