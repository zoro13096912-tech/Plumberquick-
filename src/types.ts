export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Will match Lucide icon names dynamically
  startingPrice: string;
  popularFor: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
  avatarSeed: string; // Used for random safe avatar seeds
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  billing: string;
  description: string;
  isPopular: boolean;
  features: string[];
  badge?: string;
}

export interface BookingSubmission {
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  notes?: string;
}
