"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Eye, EyeOff, LogOut } from "lucide-react";
import { formatPrice } from "../../lib/utils";
import type { Product } from "../../types";

const ADMIN_PASSWORD = "luxe2024"; // ← Change this!

const emptyProduct: Omit<Product, "id"> = {
  name: "", description: "", price: 0,
  image: "", category: "", quantity: 0, featured: false,
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<Omit<Product, "id">>(emptyProduct);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (authed) {
      import("../../data/products.json").then((m) => setProducts(m.default as Product[]));
    }
  }, [authed]);

  const login = () => {
    if (password === ADMIN_PASSWORD) { setAuthed(true); setError(""); }
    else setError("Incorrect password.");
  };

  const saveProduct = () => {
    if (!form.name || !form.price) return;
    if (editing) {
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? { ...editing, ...form } : p)));
    } else {
      setProducts((prev) => [...prev, { ...form, id: Date.now().toString() }]);
    }
    setForm(emptyProduct);
    setEditing(null);
    setShowForm(false);
  };

  const deleteProduct = (id: string) => {
    if (confirm("Delete this product?"))
      setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const editProduct = (p: Product) => {
    setEditing(p);
    setForm({ name: p.name, description: p.description, price: p.price,
      image: p.image, category: p.category, quantity: p.quantity, featured: p.featured });
    setShowForm(true);
  };

  /* ── Login ── */
  if (!authed) {
    return (
      <div
        style={{ paddingTop: "var(--nav-height)" }}
        className="min-h-screen flex items-center justify-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm p-10 border rounded-sm"
          style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)" }}
        >
          <h1 className="font-serif text-3xl mb-2">Admin</h1>
          <p className="text-xs muted tracking-wider mb-8">Enter your password to continue</p>

          <div className="relative mb-4">
            <input
              type={showPw ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && login()}
              className="w-full px-4 py-3 text-sm border bg-transparent outline-none focus:border-gold transition-colors font-sans pr-10"
              style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              className="absolute right-3 top-1/2 -translate-y-1/2 muted"
            >
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && <p className="text-red-400 text-xs mb-4">{error}</p>}

          <button
            onClick={login}
            className="w-full py-3 text-sm tracking-widest uppercase font-sans text-white hover:opacity-80 transition-opacity"
            style={{ backgroundColor: "var(--color-gold)" }}
          >
            Enter
          </button>
        </motion.div>
      </div>
    );
  }

  /* ── Dashboard ── */
  return (
    <div style={{ paddingTop: "var(--nav-height)" }} className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="font-serif text-4xl font-light">Admin Dashboard</h1>
          <p className="text-xs muted tracking-wider mt-1">{products.length} products</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => { setShowForm(true); setEditing(null); setForm(emptyProduct); }}
            className="flex items-center gap-2 px-5 py-2 text-sm tracking-widest uppercase font-sans border hover:border-gold hover:gold-text transition-all"
            style={{ borderColor: "var(--color-border)" }}
          >
            <Plus size={15} /> Add Product
          </button>
          <button onClick={() => setAuthed(false)} className="muted hover:gold-text transition-colors">
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 p-8 border rounded-sm"
          style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-gold)" }}
        >
          <h2 className="font-serif text-2xl mb-6">{editing ? "Edit Product" : "New Product"}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(["name", "category", "image"] as const).map((field) => (
              <input
                key={field}
                type="text"
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field] as string}
                onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
                className="px-4 py-3 text-sm border bg-transparent outline-none focus:border-gold transition-colors font-sans"
                style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
              />
            ))}
            <input
              type="number"
              placeholder="Price (₦)"
              value={form.price || ""}
              onChange={(e) => setForm((prev) => ({ ...prev, price: Number(e.target.value) }))}
              className="px-4 py-3 text-sm border bg-transparent outline-none focus:border-gold transition-colors font-sans"
              style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
            />
            <input
              type="number"
              placeholder="Quantity"
              value={form.quantity || ""}
              onChange={(e) => setForm((prev) => ({ ...prev, quantity: Number(e.target.value) }))}
              className="px-4 py-3 text-sm border bg-transparent outline-none focus:border-gold transition-colors font-sans"
              style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
            />
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="md:col-span-2 px-4 py-3 text-sm border bg-transparent outline-none focus:border-gold transition-colors font-sans resize-none"
              style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
            />
            <label className="flex items-center gap-2 text-sm muted cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                style={{ accentColor: "var(--color-gold)" }}
              />
              Featured product
            </label>
          </div>
          <div className="flex gap-4 mt-6">
            <button
              onClick={saveProduct}
              className="px-8 py-3 text-sm tracking-widest uppercase font-sans text-white hover:opacity-80 transition-opacity"
              style={{ backgroundColor: "var(--color-gold)" }}
            >
              {editing ? "Save Changes" : "Add Product"}
            </button>
            <button
              onClick={() => { setShowForm(false); setEditing(null); }}
              className="px-8 py-3 text-sm tracking-widest uppercase font-sans muted hover:gold-text transition-colors"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm font-sans">
          <thead>
            <tr className="border-b text-left" style={{ borderColor: "var(--color-border)" }}>
              {["Product", "Category", "Price", "Stock", "Featured", "Actions"].map((h) => (
                <th key={h} className="pb-3 pr-6 text-xs tracking-widest uppercase muted font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr
                key={p.id}
                className="border-b transition-colors"
                style={{ borderColor: "var(--color-border)" }}
              >
                <td className="py-4 pr-6">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-sm overflow-hidden shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.image} alt={p.name} className="object-cover w-full h-full" />
                    </div>
                    <span className="font-serif text-base">{p.name}</span>
                  </div>
                </td>
                <td className="py-4 pr-6 muted">{p.category}</td>
                <td className="py-4 pr-6 gold-text">{formatPrice(p.price)}</td>
                <td className="py-4 pr-6">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      p.quantity > 0
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    }`}
                  >
                    {p.quantity > 0 ? `${p.quantity} units` : "Out"}
                  </span>
                </td>
                <td className="py-4 pr-6">
                  {p.featured
                    ? <span className="text-xs gold-text">★ Yes</span>
                    : <span className="text-xs muted">—</span>}
                </td>
                <td className="py-4">
                  <div className="flex gap-3">
                    <button onClick={() => editProduct(p)} className="muted hover:gold-text transition-colors">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => deleteProduct(p.id)} className="muted hover:text-red-400 transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className="mt-8 p-4 border rounded-sm"
        style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
      >
        <p className="text-xs muted tracking-wider">
          💡 <strong>Note:</strong> Admin edits are in-memory only. To persist changes, copy the updated product list and replace <code>data/products.json</code>.
        </p>
      </div>
    </div>
  );
}