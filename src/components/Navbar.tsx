"use client";

import { useState } from "react";
import Link from "next/link";
import { Plane, Menu, X } from "lucide-react";
import {
  SignInButton,
  UserButton,
  useAuth,
} from "@clerk/nextjs";

const navLinks = [
  { href: "/flights", label: "Flights" },
  { href: "/destinations", label: "Destinations" },
  { href: "/miles", label: "Miles & Smiles" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isSignedIn } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-sky-dark group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-red text-white transition-transform group-hover:scale-105">
            <Plane className="h-5 w-5 -rotate-45" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Sky<span className="text-sky-red">-Pass</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-sky-light hover:text-sky-dark"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Auth + Mobile Toggle */}
        <div className="flex items-center gap-3">
          {isSignedIn ? (
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-8 w-8",
                },
              }}
            />
          ) : (
            <SignInButton mode="modal">
              <button className="hidden cursor-pointer rounded-lg bg-sky-red px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 md:inline-flex">
                Sign In
              </button>
            </SignInButton>
          )}

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-sky-light md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-4 md:hidden">
          <ul className="flex flex-col gap-1 pt-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-4 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-sky-light hover:text-sky-dark"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-gray-100 pt-3">
            {!isSignedIn && (
              <SignInButton mode="modal">
                <button className="w-full cursor-pointer rounded-lg bg-sky-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700">
                  Sign In
                </button>
              </SignInButton>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
