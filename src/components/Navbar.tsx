"use client";

import React from 'react';
import Link from 'next/link';
import LanguageSwitcher from './LanguageSwitcher';
import { usePathname } from "next/navigation";
import { Home } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="bg-beige sticky top-0 z-40 header-shadow">

      <div className="container mx-auto px-6 py-4 flex items-center justify-between">

        <Link
          href="/"
          className="text-2xl font-serif text-haven hover:text-yellow-500 transition"
          title="Click here anytime to return to the Home Page"
        >
          🏠 Hideaway Haven
        </Link>

        <nav className="flex gap-8 items-center">

          <Link
            href="/"
            className={`flex items-center gap-2 ${
              pathname === "/"
                ? "text-yellow-500 font-bold"
                : ""
            }`}
          >
            <Home size={20} />
            Home
          </Link>

          <Link
            href="/rooms"
            className={pathname === "/rooms"
              ? "text-yellow-500 font-bold"
              : ""}
          >
            Rooms
          </Link>

          <Link
            href="/gallery"
            className={pathname === "/gallery"
              ? "text-yellow-500 font-bold"
              : ""}
          >
            Gallery
          </Link>

          <Link
            href="/about"
            className={pathname === "/about"
              ? "text-yellow-500 font-bold"
              : ""}
          >
            About
          </Link>

          <Link
            href="/contact"
            className={pathname === "/contact"
              ? "text-yellow-500 font-bold"
              : ""}
          >
            Contact
          </Link>

        </nav>

        <div className="md:hidden">
          <LanguageSwitcher />
        </div>
      </div>

      <div className="bg-yellow-100 text-center py-2 text-sm text-gray-700">
        Click on <strong>🏠 Hideaway Haven</strong> anytime to return Home.
      </div>

    </header>
  );
}