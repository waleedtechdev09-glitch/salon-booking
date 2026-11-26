export type Service = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  duration_min: number;
  price_cents: number;
};

export type Staff = {
  id: string;
  name: string;
  role: string;
  bio: string | null;
};

export type BookingConfirmation = {
  bookingId?: string;
  serviceName: string;
  staffName: string;
  date: string;
  time: string;
  customerName: string;
};

export type BookingInput = {
  serviceId: string;
  /** null means "any available specialist". */
  staffId: string | null;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};
