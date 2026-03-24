export interface EventCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  startingPrice: number;
}

export interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
  category: string;
}

export interface EventPackage {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  basePrice: number;
  features: string[];
  popular?: boolean;
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface Booking {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  eventCategory: string;
  packageName: string;
  addOns: string[];
  date: string;
  timeSlot: string;
  totalPrice: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
}

export const eventCategories: EventCategory[] = [
  {
    id: "birthday",
    title: "Birthday Surprises",
    description: "Make their special day unforgettable with curated birthday celebrations",
    icon: "🎂",
    image: "birthday",
    startingPrice: 4999,
  },
  {
    id: "proposal",
    title: "Proposals",
    description: "Create the perfect moment to pop the question with stunning setups",
    icon: "💍",
    image: "proposal",
    startingPrice: 9999,
  },
  {
    id: "anniversary",
    title: "Anniversaries",
    description: "Celebrate years of love with elegantly planned anniversary events",
    icon: "❤️",
    image: "anniversary",
    startingPrice: 7499,
  },
  {
    id: "special",
    title: "Special Occasions",
    description: "Baby showers, graduations, promotions — every milestone deserves celebration",
    icon: "🎉",
    image: "special",
    startingPrice: 3999,
  },
];

export const eventPackages: EventPackage[] = [
  // Birthday
  { id: "bday-basic", categoryId: "birthday", name: "Classic Celebration", basePrice: 4999, description: "A beautiful birthday setup with essentials", features: ["Basic decorations", "Birthday banner", "Balloon bouquet", "Background music setup"], },
  { id: "bday-premium", categoryId: "birthday", name: "Grand Birthday Bash", basePrice: 9999, description: "An unforgettable birthday experience", features: ["Premium decorations", "Theme-based setup", "Balloon arch", "LED lights", "Fog machine entry", "Background music"], popular: true },
  { id: "bday-luxury", categoryId: "birthday", name: "Royal Celebration", basePrice: 19999, description: "The ultimate luxury birthday experience", features: ["Luxury venue decor", "Custom theme design", "LED screen display", "Professional DJ", "Fog + confetti entry", "Photo booth", "Complimentary cake"], },
  // Proposal
  { id: "prop-intimate", categoryId: "proposal", name: "Intimate Proposal", basePrice: 9999, description: "A private, romantic proposal setting", features: ["Rose petal pathway", "Candle setup", "Fairy lights", "Proposal banner", "Background music"], },
  { id: "prop-grand", categoryId: "proposal", name: "Grand Proposal", basePrice: 19999, description: "A show-stopping proposal experience", features: ["Premium venue setup", "Rose arch", "LED screen message", "Drone photography", "Musician/violinist", "Champagne setup"], popular: true },
  // Anniversary
  { id: "ann-silver", categoryId: "anniversary", name: "Silver Package", basePrice: 7499, description: "Elegant anniversary celebration", features: ["Elegant decorations", "Candle-lit setup", "Photo wall", "Background music", "Flower arrangements"], },
  { id: "ann-gold", categoryId: "anniversary", name: "Golden Package", basePrice: 14999, description: "Premium anniversary experience", features: ["Luxury decorations", "Custom photo timeline", "LED display", "Live music", "Gourmet dinner setup", "Champagne toast"], popular: true },
  // Special
  { id: "spec-basic", categoryId: "special", name: "Milestone Moment", basePrice: 3999, description: "Celebrate any special occasion beautifully", features: ["Themed decorations", "Custom banner", "Balloon setup", "Background music"], },
  { id: "spec-premium", categoryId: "special", name: "Grand Celebration", basePrice: 8999, description: "Make any occasion extraordinary", features: ["Premium themed decor", "Custom props", "LED lighting", "Fog effects", "Photo corner", "Music setup"], popular: true },
];

export const addOns: AddOn[] = [
  { id: "addon-decor-premium", name: "Premium Decorations", description: "Upgraded floral and thematic decorations", price: 2999, icon: "🌸", category: "Decorations" },
  { id: "addon-decor-balloon", name: "Balloon Arch", description: "Stunning custom balloon arch", price: 1999, icon: "🎈", category: "Decorations" },
  { id: "addon-gift-hamper", name: "Gift Hamper", description: "Curated luxury gift hamper", price: 2499, icon: "🎁", category: "Gifts" },
  { id: "addon-gift-custom", name: "Custom Gift Box", description: "Personalized gift box with custom items", price: 3499, icon: "📦", category: "Gifts" },
  { id: "addon-led-screen", name: "LED Screen Display", description: "LED screen with custom photo/video slideshow", price: 3999, icon: "📺", category: "Tech" },
  { id: "addon-photographer", name: "Professional Photographer", description: "2-hour professional photography session", price: 4999, icon: "📸", category: "Media" },
  { id: "addon-videographer", name: "Videographer", description: "Professional event videography", price: 5999, icon: "🎥", category: "Media" },
  { id: "addon-entry-fog", name: "Fog Machine Entry", description: "Dramatic fog machine grand entry", price: 1499, icon: "🌫️", category: "Special Effects" },
  { id: "addon-entry-confetti", name: "Confetti Blast", description: "Confetti cannon celebration moment", price: 999, icon: "🎊", category: "Special Effects" },
  { id: "addon-venue-rooftop", name: "Rooftop Venue", description: "Exclusive rooftop venue upgrade", price: 7999, icon: "🏙️", category: "Venue" },
  { id: "addon-venue-garden", name: "Garden Venue", description: "Beautiful garden venue setting", price: 5999, icon: "🌳", category: "Venue" },
  { id: "addon-cake", name: "Designer Cake", description: "Custom-designed celebration cake", price: 1999, icon: "🎂", category: "Food" },
];

export const timeSlots: TimeSlot[] = [
  { id: "slot-1", time: "10:00 AM - 12:00 PM", available: true },
  { id: "slot-2", time: "12:00 PM - 2:00 PM", available: true },
  { id: "slot-3", time: "2:00 PM - 4:00 PM", available: false },
  { id: "slot-4", time: "4:00 PM - 6:00 PM", available: true },
  { id: "slot-5", time: "6:00 PM - 8:00 PM", available: true },
  { id: "slot-6", time: "8:00 PM - 10:00 PM", available: true },
];

// Mock bookings for admin
export const mockBookings: Booking[] = [
  { id: "BK001", customerName: "Rahul Sharma", email: "rahul@email.com", phone: "+91 98765 43210", eventCategory: "Birthday Surprises", packageName: "Grand Birthday Bash", addOns: ["Professional Photographer", "Designer Cake"], date: "2026-03-25", timeSlot: "6:00 PM - 8:00 PM", totalPrice: 16997, status: "confirmed", createdAt: "2026-03-18" },
  { id: "BK002", customerName: "Priya Patel", email: "priya@email.com", phone: "+91 87654 32109", eventCategory: "Proposals", packageName: "Grand Proposal", addOns: ["Videographer", "Rooftop Venue"], date: "2026-03-28", timeSlot: "8:00 PM - 10:00 PM", totalPrice: 33997, status: "pending", createdAt: "2026-03-19" },
  { id: "BK003", customerName: "Amit Kumar", email: "amit@email.com", phone: "+91 76543 21098", eventCategory: "Anniversaries", packageName: "Golden Package", addOns: ["LED Screen Display"], date: "2026-03-22", timeSlot: "4:00 PM - 6:00 PM", totalPrice: 18998, status: "completed", createdAt: "2026-03-15" },
];

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}
