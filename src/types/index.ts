export interface Room {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  capacity: number;
  amenities: string[];
  images: string[];
  featured?: boolean;
  availability?: any;
  createdAt?: string;
}

export interface Booking {
  id: string;
  guestName: string;
  email: string;
  phone?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: string;
  extras?: string[];
  paymentStatus?: string;
  bookingStatus?: string;
  createdAt?: string;
}
