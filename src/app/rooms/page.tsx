import React from "react";
import Image from "next/image";
import Link from "next/link";

const rooms = [
  {
    slug: "deluxe-queen",
    name: "Deluxe Queen Room",
    description: "A cozy, boutique room with elegant styling, a queen bed, and all the comforts for a relaxed Cape Town stay.",
    price: 1200,
    capacity: 2,
    mainImage: "/room1.jpg",
    gallery: ["/room1.jpg", "/room7.jpg"],
  },
  {
    slug: "executive-king",
    name: "Executive King Room",
    description: "Spacious and refined with a king bed, work-friendly setup, and a calm, modern atmosphere.",
    price: 1800,
    capacity: 2,
    mainImage: "/room2.jpg",
    gallery: ["/room2.jpg", "/room10.jpg"],
  },
  {
    slug: "luxury-suite",
    name: "Luxury Suite",
    description: "An elevated suite with premium finishes, lounge-worthy comfort, and the best of Hideaway Haven's hospitality.",
    price: 2500,
    capacity: 4,
    mainImage: "/room3.jpg",
    gallery: ["/room3.jpg", "/room15.jpg"],
  },
];

export default function RoomsPage() {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">Rooms</h1>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {rooms.map((room) => (
          <div key={room.slug} className="overflow-hidden rounded shadow bg-white">
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                src={room.mainImage}
                alt={room.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg">{room.name}</h3>
              <p className="mt-2 text-sm text-gray-600">{room.description}</p>
              <p className="mt-3 text-sm text-gray-600">Capacity: {room.capacity} guests</p>
              <p className="mt-1 text-sm text-gray-600">From R{room.price} per night</p>
              <div className="mt-4 flex gap-3">
                <Link href={`/rooms/${room.slug}`} className="inline-block text-haven">
                  View
                </Link>
                <Link href={`/booking?room=${room.slug}`} className="inline-block rounded bg-haven px-3 py-2 text-sm text-white">
                  Book This Room
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

