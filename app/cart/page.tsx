"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, MessageCircle } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { formatPrice, generateWhatsAppMessage } from "../../lib/utils";

const WHATSAPP_NUMBER = "2341234567890"; // ← Replace with real number (no +)

export default function CartPage() {
  const { cart, removeFromCart, updateQty, totalPrice, clearCart } = useCart();

  const handleWhatsApp = () => {
    const message = generateWhatsAppMessage(cart);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  if (cart.length === 0) {
    return (
      <div
        style={{ paddingTop: "var(--nav-height)" }}
        className="min-h-screen flex flex-col items-center justify-center px-6"
      >
        <p className="font-serif text-3xl muted mb-6">Your cart is empty</p>
        <Link
          href="/products"
          className="text-sm tracking-widest uppercase border px-8 py-3 hover:border-gold hover:gold-text transition-all"
          style={{ borderColor: "var(--color-border)" }}
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: "var(--nav-height)" }} className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="font-serif text-4xl font-light mb-12">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-5 pb-6 border-b"
              style={{ borderColor: "var(--color-border)" }}
            >
              <div className="relative w-20 h-24 shrink-0 rounded-sm overflow-hidden">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] tracking-widest uppercase muted mb-1">{item.category}</p>
                <p className="font-serif text-lg mb-1">{item.name}</p>
                <p className="gold-text text-sm font-sans mb-3">{formatPrice(item.price)}</p>
                <div className="flex items-center gap-3">
                  <div
                    className="flex items-center border"
                    style={{ borderColor: "var(--color-border)" }}
                  >
                    <button
                      onClick={() => updateQty(item.id, item.cartQty - 1)}
                      className="px-2 py-1 muted hover:gold-text transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="px-3 py-1 text-sm font-sans">{item.cartQty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.cartQty + 1)}
                      className="px-2 py-1 muted hover:gold-text transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="muted hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="font-sans font-medium text-sm">
                {formatPrice(item.price * item.cartQty)}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div
            className="p-6 border rounded-sm"
            style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)" }}
          >
            <h2 className="font-serif text-2xl mb-6">Order Summary</h2>
            <div className="flex justify-between text-sm mb-3">
              <span className="muted">Subtotal</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-sm mb-6">
              <span className="muted">Delivery</span>
              <span className="muted">Calculated on WhatsApp</span>
            </div>
            <div
              className="border-t pt-4 mb-8 flex justify-between font-serif text-xl"
              style={{ borderColor: "var(--color-border)" }}
            >
              <span>Total</span>
              <span className="gold-text">{formatPrice(totalPrice)}</span>
            </div>

            <button
              onClick={handleWhatsApp}
              className="w-full py-4 flex items-center justify-center gap-3 text-sm tracking-widest uppercase font-sans text-white transition-all duration-300 hover:opacity-90"
              style={{ backgroundColor: "#25D366" }}
            >
              <MessageCircle size={18} />
              Order via WhatsApp
            </button>

            <button
              onClick={clearCart}
              className="w-full mt-3 py-3 text-xs tracking-widest uppercase muted hover:gold-text transition-colors"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}