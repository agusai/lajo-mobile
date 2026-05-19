// Mobile App Type Definitions

export type UserRole = 'tourist' | 'rider' | 'vendor' | 'operator' | 'guest';
export type BookingStatus = 'pending' | 'waiting_pickup' | 'active' | 'overdue' | 'returned' | 'completed' | 'cancelled';
export type PaymentMethod = 'cash' | 'qr_code' | 'fpx';
export type PickupMethod = 'self' | 'delivery';
export type DeliveryJobStatus = 'pending' | 'assigned' | 'picked_up' | 'in_transit' | 'delivered' | 'completed' | 'cancelled';

export interface Motor {
  id: string;
  model: string;
  plate: string;
  price_per_day_rm: number;
  stock: number;
  status: string;
  image_url?: string;
  vendor_id?: string;
}

export interface CartItem {
  motor_id: string;
  motor: Motor;
  quantity: number;
  rental_start: string;
  rental_end: string;
  duration_hours: number;
  price_rm: number;
  license_image_url?: string;
  license_verified?: boolean;
}

export interface Cart {
  items: CartItem[];
  pickup_method: PickupMethod;
  delivery_address?: string;
  delivery_fee_rm: number;
  deposit_rm: number;
}

export interface User {
  id?: string;
  full_name: string;
  email?: string;
  phone: string;
  role: UserRole;
  avatar_url?: string;
  rewards_points?: number;
  referral_code?: string;
}

export interface Booking {
  id: string;
  booking_ref: string;
  tourist_id?: string;
  guest_name?: string;
  guest_whatsapp?: string;
  total_amount_rm: number;
  deposit_rm: number;
  delivery_fee_rm: number;
  pickup_method: PickupMethod;
  payment_method: PaymentMethod;
  payment_status: string;
  booking_status: BookingStatus;
  qr_code_image_url?: string;
  created_at: string;
  items?: BookingItem[];
}

export interface BookingItem {
  id: string;
  booking_id: string;
  motor_id: string;
  motor?: Motor;
  rental_start: string;
  rental_end: string;
  duration_hours: number;
  rental_price_rm: number;
  license_image_url?: string;
  license_verified: boolean;
}

export interface DeliveryJob {
  id: string;
  booking_id: string;
  job_type: 'delivery_to_tourist' | 'pickup_from_tourist';
  rider_id?: string;
  status: DeliveryJobStatus;
  pickup_location: string;
  dropoff_location: string;
  earnings_rm?: number;
  created_at: string;
}

export interface RewardsInfo {
  points_balance: number;
  referral_code: string;
  lifetime_points: number;
  next_reward_at: number; // points needed for next reward
}

export interface LicenseVerificationResult {
  verified: boolean;
  licenseNumber?: string;
  fullName?: string;
  expiryDate?: string;
  confidence?: number;
  error?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T = any> {
  success: boolean;
  data: T[];
  count: number;
  page?: number;
  pageSize?: number;
}
