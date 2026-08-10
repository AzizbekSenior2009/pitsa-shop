import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import defaultMenuItems from '../data/menu';

const useStore = create(
  persist(
    (set) => ({
      cart: [],
      favorites: [],
      language: 'uz',
      theme: 'dark',
      user: null,
      orders: [],
      products: defaultMenuItems,
      toast: null,
      isCartOpen: false,
      setLanguage: (language) => set({ language }),
      setTheme: (theme) => set({ theme }),
      setUser: (user) => set({ user }),
      setOrders: (orders) => set({ orders }),
      setProducts: (products) => set({ products }),
      addProduct: (product) =>
        set((state) => ({
          products: [
            {
              ...product,
              id: product.id || `product-${Date.now()}`,
              price: Number(product.price) || 0,
              rating: Number(product.rating) || 4.8,
              ingredients: product.ingredients || [],
              gallery: product.gallery || (product.image ? [product.image] : []),
            },
            ...state.products,
          ],
        })),
      setToast: (toast) => set({ toast }),
      clearToast: () => set({ toast: null }),
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      addToCart: (item) =>
        set((state) => {
          const existing = state.cart.find((entry) => entry.id === item.id);
          if (existing) {
            return {
              cart: state.cart.map((entry) =>
                entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
              ),
            };
          }
          return { cart: [...state.cart, { ...item, quantity: 1 }] };
        }),
      removeFromCart: (id) =>
        set((state) => ({ cart: state.cart.filter((entry) => entry.id !== id) })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          cart: state.cart
            .map((entry) => (entry.id === id ? { ...entry, quantity: Math.max(1, quantity) } : entry))
            .filter((entry) => entry.quantity > 0),
        })),
      clearCart: () => set({ cart: [] }),
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((entry) => entry !== id)
            : [...state.favorites, id],
        })),
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      updateOrder: (updatedOrder) =>
        set((state) => ({ orders: state.orders.map((order) => (order.id === updatedOrder.id ? updatedOrder : order)) })),
      removeOrder: (id) => set((state) => ({ orders: state.orders.filter((order) => order.id !== id) })),
    }),
    {
      name: 'pitsa-store',
      partialize: (state) => ({ cart: state.cart, favorites: state.favorites, language: state.language, theme: state.theme, user: state.user, orders: state.orders, products: state.products }),
    },
  ),
);

export default useStore;
