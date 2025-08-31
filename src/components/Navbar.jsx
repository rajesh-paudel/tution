"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center text-blue-600 font-bold text-2xl">
            <Link href="/">TuitionApp</Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center space-x-6 text-gray-700 font-semibold">
            <Link href="/" className="hover:text-blue-600 transition">
              Home
            </Link>
            <Link href="/classes" className="hover:text-blue-600 transition">
              Classes
            </Link>
            <Link href="/login" className="hover:text-blue-600 transition">
              Login
            </Link>
            <Link href="/profile" className="hover:text-blue-600 transition">
              Profile
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <Link
            href="/"
            className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/classes"
            className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
            onClick={() => setIsOpen(false)}
          >
            Classes
          </Link>
          <Link
            href="/login"
            className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
            onClick={() => setIsOpen(false)}
          >
            Login
          </Link>
          <Link
            href="/profile"
            className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
            onClick={() => setIsOpen(false)}
          >
            Profile
          </Link>
        </div>
      )}
    </nav>
  );
}
