export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  duration: string;
  price: number;
  image: string;
  description: string;
  highlights: string[];
  teaReady: boolean;
}

export interface TeaPillar {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface BarberProfile {
  id: string;
  name: string;
  role: string;
  experience: string;
  image: string;
  specialties: string[];
  teaCertified: boolean;
  bio: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  volume: string;
  bioactive: string;
  price: number;
  description: string;
  accentTone: 'gold' | 'amazon';
  bottleStyle: 'jar' | 'dropper' | 'pump' | 'tube';
}

export interface AmbassadorProductItem {
  id: string;
  name: string;
  category: string;
  badge: string;
  image: string;
  includedProducts: string[];
  bioactive: string;
  price: number;
  description: string;
}

export interface PromoOffer {
  id: string;
  title: string;
  windowLabel: string;
  originalPrice: number;
  promoPrice: number;
  discountPercent: number;
  description: string;
  days: string[];
  hours: string[];
}

export interface ClubPlan {
  id: string;
  name: string;
  subtitle: string;
  monthlyPrice: number;
  featured?: boolean;
  bioactives: string;
  productsIncluded: string[];
  barbershopPerks: string[];
}

export interface HairHistoryProfile {
  id: string;
  clientName: string;
  lastVisit: string;
  barberName: string;
  cutFormula: string;
  beardSpec: string;
  sensoryNote: string;
  recommendedInterval: string;
}

export interface StoreLocation {
  id: string;
  name: string;
  shortName: string;
  neighborhood: string;
  address: string;
  shortAddress: string;
  cityState: string;
  cep: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  hoursWeekday: string;
  hoursSunday: string;
}

export interface BookingPrefill {
  serviceId?: string;
  barberId?: string;
  unitId?: string;
  teaAdapted?: boolean;
  promoLabel?: string;
  day?: string;
  time?: string;
}

export type ChatStep =
  | 'ask_name'
  | 'ask_intent'
  | 'choose_services'
  | 'choose_day_time'
  | 'choose_products'
  | 'review_summary'
  | 'request_correction';

export interface ChatAttachment {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  kind: 'image' | 'pdf';
  url: string;
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  speechText?: string;
  attachment?: ChatAttachment;
  timestamp: string;
}
