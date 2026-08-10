import React from 'react';
import Link from 'next/link';

const sampleRooms = [
  { id: 'deluxe-queen', name: 'Deluxe Queen Room', price: 120, capacity: 2, slug: 'deluxe-queen' },
  { id: 'executive-king', name: 'Executive King Room', price: 180, capacity: 2, slug: 'executive-king' },
  { id: 'luxury-suite', name: 'Luxury Suite', price: 320, capacity: 4, slug: 'luxury-suite' }
];

export default function RoomsPage(){
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Rooms</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {sampleRooms.map(r => (
          <div key={r.id} className="bg-white rounded shadow overflow-hidden">
            <div className="h-48 bg-gray-200" />
            <div className="p-4">
              <h3 className="font-semibold">{r.name}</h3>
              <p className="text-sm text-gray-600 mt-2">Capacity: {r.capacity} guests</p>
              <p className="text-sm text-gray-600 mt-2">From R{r.price} per night</p>
              <Link href={`/rooms/${r.slug}`} className="mt-4 inline-block text-haven">View</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
