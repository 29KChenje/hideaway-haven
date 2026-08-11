import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const ROOMS = {
  "deluxe-queen": {
    slug: "deluxe-queen",
    id: "deluxe-queen",
    name: "Deluxe Queen Room",
    price: 1200,
    capacity: 2,
    description: "A cozy, boutique room with elegant styling, a queen bed, and all the comforts for a relaxed Cape Town stay.",
    mainImage: "/room1.jpg",
    gallery: ["/room1.jpg", "/room7.jpg"],
  },
  "executive-king": {
    slug: "executive-king",
    id: "executive-king",
    name: "Executive King Room",
    price: 1800,
    capacity: 2,
    description: "Spacious and refined with a king bed, work-friendly setup, and a calm, modern atmosphere.",
    mainImage: "/room2.jpg",
    gallery: ["/room2.jpg", "/room10.jpg"],
  },
  "luxury-suite": {
    slug: "luxury-suite",
    id: "luxury-suite",
    name: "Luxury Suite",
    price: 2500,
    capacity: 4,
    description: "An elevated suite with premium finishes, lounge-worthy comfort, and the best of Hideaway Haven's hospitality.",
    mainImage: "/room3.jpg",
    gallery: ["/room3.jpg", "/room15.jpg"],
  },
} as const;

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = ROOMS[slug as keyof typeof ROOMS];

  if (!room) return notFound();

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-serif">{room.name}</h1>
      <p className="mt-4 text-gray-700">{room.description}</p>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="relative h-80 overflow-hidden rounded-lg">
          <Image
            src={room.mainImage}
            alt={room.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="rounded bg-white p-6 shadow">
          <p className="text-sm text-gray-700">Capacity: {room.capacity} guests</p>
          <p className="mt-2 text-sm text-gray-700">Price: R{room.price} per night</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {room.gallery.map((image) => (
              <div key={image} className="relative h-24 overflow-hidden rounded">
                <Image
                  src={image}
                  alt={`${room.name} gallery`}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <Link href={`/booking?room=${room.slug}`} className="inline-block rounded bg-haven px-4 py-2 text-white">
              Book This Room
            </Link>
            <Link href="/rooms" className="inline-block rounded bg-gray-200 px-4 py-2 text-gray-800">
              View all rooms
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

