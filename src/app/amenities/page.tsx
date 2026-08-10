import React from 'react';
import { LucideWifi, LucideBox, LucideTv, LucideCoffee } from 'lucide-react';

const AMENITIES = [
  { key: 'wifi', label: 'Free Wi-Fi', icon: 'wifi' },
  { key: 'parking', label: 'Secure Parking', icon: 'box' },
  { key: 'tv', label: 'Smart TV', icon: 'tv' },
  { key: 'housekeeping', label: 'Daily Housekeeping', icon: 'box' },
  { key: 'breakfast', label: 'Breakfast', icon: 'coffee' },
  { key: 'patio', label: 'Outdoor Patio', icon: 'box' }
];

export default function Amenities(){
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Amenities</h1>
      <p className="mt-3 text-gray-700">Our thoughtfully curated amenities to make your stay comfortable.</p>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {AMENITIES.map(a=> (
          <div key={a.key} className="p-4 bg-white rounded shadow flex items-center gap-3">
            <div className="bg-beige w-12 h-12 rounded flex items-center justify-center text-hideaway">{a.label.charAt(0)}</div>
            <div>
              <div className="font-semibold">{a.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
