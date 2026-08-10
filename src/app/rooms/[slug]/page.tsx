import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';

const ROOMS = {
  'deluxe-queen': {
    id: 'deluxe-queen',
    name: 'Deluxe Queen Room',
    price: 120,
    capacity: 2,
    description: 'Cozy deluxe queen room with ensuite bathroom and boutique styling.',
    images: ['/images/room1-1.jpg', '/images/room1-2.jpg']
  },
  'executive-king': {
    id: 'executive-king',
    name: 'Executive King Room',
    price: 180,
    capacity: 2,
    description: 'Spacious executive king with city views and workspace.',
    images: ['/images/room2-1.jpg', '/images/room2-2.jpg']
  },
  'luxury-suite': {
    id: 'luxury-suite',
    name: 'Luxury Suite',
    price: 320,
    capacity: 4,
    description: 'Opulent suite with lounge area and private balcony.',
    images: ['/images/room3-1.jpg', '/images/room3-2.jpg']
  }
};

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = ROOMS[slug as keyof typeof ROOMS];
  if (!room) return notFound();

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">{room.name}</h1>
      <p className="mt-4 text-gray-700">{room.description}</p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="h-64 bg-gray-200 relative overflow-hidden">
            <img src={room.images[0]} alt={room.name} className="w-full h-full object-cover" />
          </div>
        </div>
        <div>
          <p className="text-sm">Capacity: {room.capacity}</p>
          <p className="text-sm">Price: R{room.price} per night</p>

          <div className="mt-6">
            <Link href="/booking" className="inline-block mt-4 px-4 py-2 bg-haven text-white rounded">Start booking</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
