"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="border-t py-12"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="font-serif text-2xl gold-text tracking-[0.2em] mb-3">LUXE</p> {/* ← Store name */}
          <p className="text-sm muted leading-relaxed">
            Curated luxury, delivered with care. {/* ← Tagline */}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest muted mb-4">Navigate</p>
          <div className="flex flex-col gap-2">
            <Link href="/" className="text-sm muted hover:gold-text transition-colors">Home</Link>
            <Link href="/products" className="text-sm muted hover:gold-text transition-colors">Shop</Link>
            <Link href="/cart" className="text-sm muted hover:gold-text transition-colors">Cart</Link>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest muted mb-4">Contact</p>
          <a
            href="https://wa.me/2341234567890" /* ← Replace with real WhatsApp number */
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm muted hover:gold-text transition-colors"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
      <div
        className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t text-center"
        style={{ borderColor: "var(--color-border)" }}
      >
        <p className="text-xs muted tracking-wider">
          © {new Date().getFullYear()} Luxe Store. All rights reserved. {/* ← Store name */}
        </p>
      </div>
    </footer>
  );
}