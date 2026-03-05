import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return `₦${price.toLocaleString("en-NG")}`;
}

export function generateWhatsAppMessage(
  items: { name: string; cartQty: number; price: number }[]
): string {
  const lines = items.map(
    (item) =>
      `• ${item.name} x${item.cartQty} — ₦${(item.price * item.cartQty).toLocaleString("en-NG")}`
  );
  const total = items.reduce((sum, item) => sum + item.price * item.cartQty, 0);
  return encodeURIComponent(
    `Hello! I'd like to place an order:\n\n${lines.join("\n")}\n\nTotal: ₦${total.toLocaleString("en-NG")}\n\nPlease confirm availability. Thank you!`
  );
}