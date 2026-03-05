"use client";

import { use, useState } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Minus, Plus } from "lucide-react";
import { useCart } from "../../../context/CartContext";
import { formatPrice } from "../../../lib/utils";
import productsData from "../../../data/products.json";
import type { Product } from "../../../types";

const allProducts = productsData as Product[];

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = allProducts.find((p) => p.id === id);
  if (!product) notFound();

  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div style={{ paddingTop: "var(--nav-height)" }} className="max-w-7xl mx-auto px-6 py-16">
      <Link
        href="/products"
        className="text-xs tracking-widest uppercase muted hover:gold-text transition-colors mb-10 inline-block"
      >
        ← Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[3/4] rounded-sm overflow-hidden"
        >
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <p className="text-xs tracking-widest uppercase gold-text mb-3">{product.category}</p>
          <h1 className="font-serif text-4xl font-light mb-4">{product.name}</h1>
          <p className="font-serif text-3xl gold-text mb-6">{formatPrice(product.price)}</p>
          <div className="w-12 h-px mb-6" style={{ backgroundColor: "var(--color-border)" }} />
          <p className="text-sm muted leading-relaxed mb-8">{product.description}</p>

          <p className="text-xs muted mb-6 tracking-wider">
            {product.quantity > 0 ? `${product.quantity} in stock` : "Out of stock"}
          </p>

          {product.quantity > 0 && (
            <div className="flex items-center gap-4 mb-8">
              <div
                className="flex items-center border"
                style={{ borderColor: "var(--color-border)" }}
              >
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-3 py-2 muted hover:gold-text transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="px-4 py-2 text-sm font-sans min-w-[3rem] text-center">{qty}</span>
                <button
                  onClick={() => setQty(Math.min(product.quantity, qty + 1))}
                  className="px-3 py-2 muted hover:gold-text transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          )}

          <button
            onClick={() => addToCart(product, qty)}
            disabled={product.quantity === 0}
            className="flex items-center justify-center gap-3 w-full py-4 text-sm tracking-widest uppercase font-sans border hover:bg-gold hover:border-gold hover:text-white transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderColor: "var(--color-gold)", color: "var(--color-gold)" }}
          >
            <ShoppingBag size={16} />
            Add to Cart
          </button>
        </motion.div>
      </div>
    </div>
  );
}