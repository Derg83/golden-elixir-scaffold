import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { BUNDLE_PRICE, products, type Product } from "@/data/products";

export type CartLine = {
  id: string; // product slug or "bundle"
  kind: "product" | "bundle";
  name: string;
  price: number;
  image: string;
  quantity: number;
  meta?: string;
};

interface CartStore {
  items: CartLine[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  setOpen: (open: boolean) => void;
  addProduct: (p: Product, qty?: number) => void;
  addBundle: (qty?: number) => void;
  updateQuantity: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

const bundleNames = products.map((p) => p.name).join(" · ");

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      setOpen: (open) => set({ isOpen: open }),

      addProduct: (p, qty = 1) => {
        const items = [...get().items];
        const existing = items.find((i) => i.id === p.slug);
        if (existing) {
          existing.quantity += qty;
        } else {
          items.push({
            id: p.slug,
            kind: "product",
            name: p.name,
            price: p.price,
            image: p.image,
            quantity: qty,
            meta: p.role,
          });
        }
        set({ items, isOpen: true });
      },

      addBundle: (qty = 1) => {
        const items = [...get().items];
        const existing = items.find((i) => i.id === "bundle");
        if (existing) {
          existing.quantity += qty;
        } else {
          items.push({
            id: "bundle",
            kind: "bundle",
            name: "Tagesstack — 30 Tage",
            price: BUNDLE_PRICE,
            image: products[0].image,
            quantity: qty,
            meta: bundleNames,
          });
        }
        set({ items, isOpen: true });
      },

      updateQuantity: (id, qty) => {
        if (qty <= 0) {
          set({ items: get().items.filter((i) => i.id !== id) });
          return;
        }
        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, quantity: qty } : i,
          ),
        });
      },

      removeItem: (id) =>
        set({ items: get().items.filter((i) => i.id !== id) }),

      clear: () => set({ items: [] }),

      totalItems: () =>
        get().items.reduce((s, i) => s + i.quantity, 0),

      totalPrice: () =>
        get().items.reduce((s, i) => s + i.price * i.quantity, 0),
    }),
    {
      name: "obsidian-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
    },
  ),
);