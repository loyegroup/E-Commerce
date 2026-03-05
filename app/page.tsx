"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import ProductCard from "../components/ProductCard";
import productsData from "../data/products.json";
import type { Product } from "../types";

const products = productsData as Product[];
const featured = products.filter((p) => p.featured);

export default function HomePage() {
  return (
    <div style={{ paddingTop: "var(--nav-height)" }}>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&auto=format"
            alt="Hero background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs tracking-[0.4em] uppercase mb-6"
            style={{ color: "var(--color-gold)" }}
          >
            New Collection {/* ← Update seasonally */}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl text-white font-light leading-tight mb-6 max-w-2xl"
          >
            Crafted for the{" "}
            <span style={{ color: "var(--color-gold-light)" }}>Discerning</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/70 text-lg font-sans font-light mb-10 max-w-lg"
          >
            Explore our curated selection of premium goods, each chosen for its
            quality and timeless appeal.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link
              href="/products"
              className="inline-block px-10 py-4 text-sm tracking-widest uppercase font-sans border border-white text-white hover:bg-white hover:text-black transition-all duration-300"
            >
              Shop Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.4em] uppercase gold-text mb-3">Handpicked</p>
          <h2 className="font-serif text-4xl font-light">Featured Pieces</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="text-center mt-14">
          <Link
            href="/products"
            className="inline-block px-10 py-3 text-sm tracking-widest uppercase border hover:border-gold hover:gold-text transition-all duration-200"
            style={{ borderColor: "var(--color-border)" }}
          >
            View All
          </Link>
        </div>
      </section>

      {/* Value props */}
      <section
        className="border-y py-12"
        style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { title: "Premium Quality", desc: "Every item is carefully vetted for excellence" },
            { title: "Secure Ordering", desc: "Order safely via WhatsApp with direct confirmation" },
            { title: "Fast Delivery", desc: "Prompt dispatch to your doorstep" },
          ].map((item) => (
            <div key={item.title}>
              <div className="w-8 h-px mx-auto mb-4" style={{ backgroundColor: "var(--color-gold)" }} />
              <h3 className="font-serif text-xl mb-2">{item.title}</h3>
              <p className="text-sm muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}