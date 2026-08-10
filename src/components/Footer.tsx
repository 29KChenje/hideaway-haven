import React from 'react';

export default function Footer(){
  return (
    <footer className="bg-hideaway text-white py-8">
      <div className="container mx-auto px-6 md:flex md:items-center md:justify-between">
        <div className="mb-4 md:mb-0">
          <div className="font-semibold">Hideaway Haven</div>
          <div className="text-sm">Luxury boutique guesthouse in Cape Town</div>
        </div>
        <div className="text-sm">
          <div>Contact: <a href="mailto:info@hideawayhaven.example" className="underline">info@hideawayhaven.example</a></div>
          <div>Phone: <a href="tel:+27123456789" className="underline">+27 12 345 6789</a></div>
        </div>
        <div className="w-full md:w-auto text-center md:text-right mt-4 md:mt-0">
          <div className="text-sm">© {new Date().getFullYear()} Hideaway Haven. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
