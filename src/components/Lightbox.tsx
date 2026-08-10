"use client";
import React from 'react';
import Image from 'next/image';

export default function Lightbox({ src, onClose }:{ src:string, onClose:()=>void }){
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center" role="dialog" aria-modal="true">
      <div className="max-w-3xl w-full p-4">
        <button onClick={onClose} aria-label="Close" className="text-white mb-2">Close</button>
        <div className="w-full h-auto rounded overflow-hidden">
          <Image src={src} alt="gallery" width={1200} height={800} style={{objectFit:'contain'}} priority />
        </div>
      </div>
    </div>
  );
}
