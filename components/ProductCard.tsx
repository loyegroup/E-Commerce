"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../lib/utils";
import type { Product } from "../types";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group rounded-sm overflow-hidden border hover:border-gold transition-all duration-300"
      style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)" }}
    >
      <Link href={`/products/${product.id}`} className="block relative overflow-hidden aspect-[3/4]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {product.quantity === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="text-white text-xs tracking-widest uppercase font-sans">
              Sold Out
            </span>
          </div>
        )}
      </Link>

      <div className="p-4">
        <p className="text-[10px] tracking-widest uppercase muted mb-1">{product.category}</p>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-serif text-lg mb-2 hover:gold-text transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-3">
          <span className="font-sans font-medium gold-text">{formatPrice(product.price)}</span>
          <button
            disabled={product.quantity === 0}
            onClick={() => addToCart(product)}
            className="p-2 border hover:bg-gold hover:border-gold hover:text-white transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
            aria-label="Add to cart"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}