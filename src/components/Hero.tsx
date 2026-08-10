import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero(){
  return (
    <section className="relative">
      <div className="h-[60vh] w-full relative">
        <Image src="/images/hero.jpg" alt="Hideaway Haven" fill style={{objectFit:'cover'}} priority />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.3)] flex items-center">
          <div className="container mx-auto px-6">
            <h1 className="text-4xl md:text-6xl font-serif text-white">Hideaway Haven</h1>
            <p className="mt-4 text-lg text-white max-w-2xl">Your Home Away From Home — Luxury boutique guesthouse in Cape Town</p>
            <div className="mt-6">
              <Link href="/rooms" className="btn-primary">Explore rooms</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
