import React from 'react';

const ATTRACTIONS = [
  { title: 'Table Mountain', desc: 'Iconic flat-topped mountain with hiking and cableway.' },
  { title: 'V&A Waterfront', desc: 'Shopping, dining and harbour activities.' },
  { title: 'Camps Bay Beach', desc: 'Beautiful sandy beaches and sunset views.' }
];

export default function Attractions(){
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Nearby Attractions</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {ATTRACTIONS.map(a=> (
          <div key={a.title} className="bg-white rounded shadow p-4">
            <h3 className="font-semibold">{a.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{a.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
