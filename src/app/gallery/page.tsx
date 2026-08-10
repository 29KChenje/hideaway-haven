"use client";
import React, { useState } from 'react';
import Lightbox from '../../components/Lightbox';
import Image from 'next/image';

const gallery = {
 accommodation:[
   "/room1.jpg",
   "/room2.jpg",
   "/room3.jpg",
   "/room15.jpg",
   "/room10.jpg",
   "/room9.jpg",
 ],
  
  Gym:[
    "/gym1.jpg",
  ],

  outdoor:[
   "/outdoor-1.jpg",
   "/outdoor-2.jpg",
   "/outdoor-3.jpg",
   "/outdoor-4.jpg",
   "/outdoor-5.jpg",
 ],

 pool:[
   "/pool.jpg"
 ],

 lounge:[
   "/lounge-1.jpg"
 ]
}

export default function GalleryPage() {
  return (
    <section className="py-16 px-6">
      <h1 className="text-4xl font-bold text-center mb-10">
        Hideaway Haven Gallery
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.values(gallery).flat().map((image, index) => (
          <div
            key={index}
            className="relative h-72 rounded-xl overflow-hidden shadow-lg"
          >
            <Image
              src={image}
              alt={`Gallery ${index}`}
              fill
              className="object-cover hover:scale-110 transition duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

