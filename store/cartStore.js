import { create } from 'zustand'
export const useCartStore = create((set, get) => ({
  items: [],
  addItem: (product, size, color) => {
    const existing = get().items.find(i => i.id === product.id && i.size === size && i.color === color)
    if (existing) {
      set({ items: get().items.map(i =>
        i.id === product.id && i.size === size && i.color === color
          ? { ...i, qty: i.qty + 1 } : i
      )})
    } else {
      set({ items: [...get().items, { ...product, size, color, qty: 1 }] })
    }
  },
  removeItem: (id, size, color) => set({
    items: get().items.filter(i => !(i.id === id && i.size === size && i.color === color))
  }),
  updateQty: (id, size, color, qty) => set({
    items: qty < 1
      ? get().items.filter(i => !(i.id === id && i.size === size && i.color === color))
      : get().items.map(i => i.id === id && i.size === size && i.color === color ? { ...i, qty } : i)
  }),
  clearCart: () => set({ items: [] }),
  getTotal: () => get().items.reduce((s, i) => s + i.price * i.qty, 0),
  getCount: () => get().items.reduce((s, i) => s + i.qty, 0),
}))