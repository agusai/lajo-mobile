import { create } from 'zustand';

export interface CartItem {
  motorId: string;
  model: string;
  price: number;
  quantity: number;
  duration?: number;
  startDate?: string;
  endDate?: string;
  licenseImage?: string;
}

interface CartState {
  items: CartItem[];
  delivery: boolean;
  deliveryAddress: string;
  addToCart: (item: CartItem) => void;
  removeFromCart: (motorId: string) => void;
  setDelivery: (value: boolean) => void;
  setDeliveryAddress: (value: string) => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  delivery: false,
  deliveryAddress: '',

  addToCart: (item) =>
    set((state) => ({
      items: [...state.items, item]
    })),

  removeFromCart: (motorId) =>
    set((state) => ({
      items: state.items.filter((i) => i.motorId !== motorId)
    })),

  setDelivery: (value) => set({ delivery: value }),

  setDeliveryAddress: (value) =>
    set({ deliveryAddress: value })
}));