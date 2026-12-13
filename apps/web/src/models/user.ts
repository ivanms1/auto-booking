import type { Booking } from "./booking";

export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
  bookings: Booking[];
  createdAt: string;
  location?: string | null;
  address1?: string | null;
  address2?: string;
  zipCode:  number | null;
  avatar: string;
  role: 'USER' | 'ADMIN'
}
