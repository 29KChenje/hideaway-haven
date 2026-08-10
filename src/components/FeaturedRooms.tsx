import React from 'react';
import Link from 'next/link';

const rooms = [
  { id: 'deluxe-queen', name: 'Deluxe Queen Room', price: 120 },
  { id: 'executive-king', name: 'Executive King Room', price: 180 },
  { id: 'luxury-suite', name: 'Luxury Suite', price: 320 }
];

export default function FeaturedRooms(){
  return (
    <section className="mt-8">
      <h3 className="text-xl font-serif text-hideaway">Featured Rooms</h3>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {rooms.map(r=> (
          <div key={r.id} className="bg-white rounded shadow overflow-hidden">
            <div className="h-48 bg-gray-200" />
            <div className="p-4">
              <h4 className="font-semibold">{r.name}</h4>
              <p className="text-sm text-gray-600 mt-2">From R{r.price} per night</p>
              <Link href={`/rooms/${r.id}`} className="inline-block mt-4 text-sm text-haven">View details</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
