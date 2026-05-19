import { create } from 'zustand';
import { Cart, CartItem, Motor } from '../types';

interface CartStore {
  cart: Cart;
  addToCart: (motor: Motor, quantity: number, rentalStart: string, rentalEnd: string, durationHours: number) => void;
  removeFromCart: (motorId: string) => void;
  updatePickupMethod: (method: 'self' | 'delivery') => void;
  setDeliveryAddress: (address: string) => void;
  updateDeliveryFee: (fee: number) => void;
  getTotalPrice: () => number;
  clearCart: () => void;
  getCartItemCount: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  cart: {
    items: [],
    pickup_method: 'self',
    delivery_fee_rm: 0,
    deposit_rm: 50,
  },

  addToCart: (motor: Motor, quantity: number, rentalStart: string, rentalEnd: string, durationHours: number) => {
    const startDate = new Date(rentalStart);
    const endDate = new Date(rentalEnd);
    const pricePerDay = motor.price_per_day_rm;
    
    let rentalPrice = 40;
    if (durationHours > 4 && durationHours <= 12) {
      rentalPrice = 60;
    } else if (durationHours > 12) {
      rentalPrice = pricePerDay * Math.ceil(durationHours / 24);
    }

    set((state) => ({
      cart: {
        ...state.cart,
        items: [
          ...state.cart.items,
          {
            motor_id: motor.id,
            motor,
            quantity,
            rental_start: rentalStart,
            rental_end: rentalEnd,
            duration_hours: durationHours,
            price_rm: rentalPrice * quantity,
          },
        ],
      },
    }));
  },

  removeFromCart: (motorId: string) => {
    set((state) => ({
      cart: {
        ...state.cart,
        items: state.cart.items.filter((item) => item.motor_id !== motorId),
      },
    }));
  },

  updatePickupMethod: (method: 'self' | 'delivery') => {
    set((state) => ({
      cart: {
        ...state.cart,
        pickup_method: method,
        delivery_fee_rm: method === 'delivery' ? 10 : 0,
      },
    }));
  },

  setDeliveryAddress: (address: string) => {
    set((state) => ({
      cart: {
        ...state.cart,
        delivery_address: address,
      },
    }));
  },

  updateDeliveryFee: (fee: number) => {
    set((state) => ({
      cart: {
        ...state.cart,
        delivery_fee_rm: fee,
      },
    }));
  },

  getTotalPrice: () => {
    const state = get();
    const rentalTotal = state.cart.items.reduce((sum, item) => sum + item.price_rm, 0);
    const depositTotal = state.cart.deposit_rm * state.cart.items.length;
    return rentalTotal + depositTotal + state.cart.delivery_fee_rm;
  },

  clearCart: () => {
    set({
      cart: {
        items: [],
        pickup_method: 'self',
        delivery_fee_rm: 0,
        deposit_rm: 50,
      },
    });
  },

  getCartItemCount: () => {
    return get().cart.items.length;
  },
}));

// Auth Store
interface AuthStore {
  user: any;
  isLoggedIn: boolean;
  token?: string;
  role: 'guest' | 'tourist' | 'rider' | 'vendor' | 'operator';
  login: (user: any, token: string, role: string) => void;
  logout: () => void;
  setGuestMode: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isLoggedIn: false,
  token: undefined,
  role: 'guest',

  login: (user: any, token: string, role: string) => {
    set({
      user,
      isLoggedIn: true,
      token,
      role: role as any,
    });
  },

  logout: () => {
    set({
      user: null,
      isLoggedIn: false,
      token: undefined,
      role: 'guest',
    });
  },

  setGuestMode: () => {
    set({
      isLoggedIn: false,
      role: 'guest',
    });
  },
}));

// Booking Store
interface BookingStore {
  currentBooking: any;
  setCurrentBooking: (booking: any) => void;
  licenseVerificationStatus: Record<string, boolean>;
  setLicenseVerified: (motorId: string, verified: boolean) => void;
}

export const useBookingStore = create<BookingStore>((set) => ({
  currentBooking: null,
  setCurrentBooking: (booking: any) => {
    set({ currentBooking: booking });
  },
  licenseVerificationStatus: {},
  setLicenseVerified: (motorId: string, verified: boolean) => {
    set((state) => ({
      licenseVerificationStatus: {
        ...state.licenseVerificationStatus,
        [motorId]: verified,
      },
    }));
  },
}));
