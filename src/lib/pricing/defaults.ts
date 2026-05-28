import type {
  BookingPaymentSettings,
  BusinessSettings,
  CtaSiteConfig,
  HeroUiSettings,
  HousecallProSettings,
  NotificationEmails,
  PackageRow,
  PricingRules,
} from "@/types/domain";

export const DEFAULT_PRICING_RULES: PricingRules = {
  baseBedroomsIncluded: 2,
  baseBathroomsIncluded: 2,
  bedroomUpchargeCents: 1800,
  bathroomUpchargeCents: 2200,
  homeTypeMultipliers: {
    apartment: 0.92,
    condo: 0.95,
    townhome: 1,
    single_family: 1.05,
    large_home: 1.12,
  },
  sqftTiers: [
    { maxSqft: 1200, upchargeCents: 0 },
    { maxSqft: 1800, upchargeCents: 2500 },
    { maxSqft: 2500, upchargeCents: 5500 },
    { maxSqft: 99999, upchargeCents: 9500 },
  ],
  frequencyDiscounts: {
    one_time: 0,
    weekly: 0.12,
    biweekly: 0.08,
    monthly: 0.05,
  },
  conditionSurcharges: {
    light: 0,
    standard: 0,
    heavy: 0.12,
    restoration: 0.22,
  },
  addOns: [
    { id: "inside_oven", name: "Inside oven", priceCents: 4500 },
    { id: "inside_fridge", name: "Inside refrigerator", priceCents: 4500 },
    { id: "interior_windows", name: "Interior windows (up to 10)", priceCents: 6500 },
    { id: "basement", name: "Basement clean add-on", priceCents: 5500 },
    { id: "laundry", name: "Laundry (1 load fold/hang)", priceCents: 2500 },
    { id: "pets", name: "Pet hair deep pass", priceCents: 3500 },
  ],
  depositEnabled: true,
  depositPercent: 30,
  depositMinimumCents: 7500,
};

export const DEFAULT_NOTIFICATION_EMAILS: NotificationEmails = {
  quoteRecipients: ["hello@brightspacecleaners.com"],
  bookingRecipients: ["hello@brightspacecleaners.com"],
  paymentRecipients: ["hello@brightspacecleaners.com"],
};

export const DEFAULT_BUSINESS_SETTINGS: BusinessSettings = {
  businessName: "Bright Space Cleaners",
  phone: "(440) 555-0198",
  supportEmail: "hello@brightspacecleaners.com",
  serviceAreas: [
    "North Ridgeville",
    "Avon",
    "Bay Village",
    "North Olmsted",
    "Westlake",
    "Strongsville",
    "Greater Cleveland",
  ],
};

export const DEFAULT_HOUSECALL_PRO: HousecallProSettings = {
  defaultBookingUrl: "",
  embedUrl: "",
  embedEnabled: false,
  notes: "",
};

export const DEFAULT_CTA_SITE_CONFIG: CtaSiteConfig = {
  getQuotePath: "/quote",
  bookNowPath: "/book-now",
  quoteSuccessMessage:
    "Thank you—we received your request and will follow up shortly.",
};

export const DEFAULT_HERO_UI: HeroUiSettings = {
  trustStripEnabled: true,
};

export const DEFAULT_BOOKING_PAYMENT_SETTINGS: BookingPaymentSettings = {
  allowDeposit: true,
  defaultPaymentPreference: "deposit",
  timeWindows: ["8:00–11:00 AM", "11:00 AM–2:00 PM", "2:00–5:00 PM"],
  sms: {
    enabled: false,
    provider: null,
    notes: "SMS notifications can be wired when you connect a provider.",
  },
};

export const FALLBACK_PACKAGES: PackageRow[] = [
  {
    id: "local-basic",
    slug: "basic-clean",
    name: "Basic Clean",
    short_description:
      "Reliable upkeep for homes that need a refresh on a regular cadence.",
    description: null,
    base_price_cents: 12900,
    estimated_hours: 2.5,
    inclusions: [],
    ideal_use_case:
      "Busy families and professionals who want dependable maintenance cleaning.",
    is_active: true,
    sort_order: 1,
  },
  {
    id: "local-deep",
    slug: "deep-clean",
    name: "Deep Clean",
    short_description:
      "A top-to-bottom reset for kitchens, baths, and living spaces.",
    description: null,
    base_price_cents: 24900,
    estimated_hours: 5,
    inclusions: [],
    ideal_use_case:
      "Seasonal refreshes, post-winter buildup, or first-time service.",
    is_active: true,
    sort_order: 2,
  },
  {
    id: "local-move",
    slug: "move-in-out",
    name: "Move In / Move Out",
    short_description:
      "Empty-home detail so you can focus on boxes, not baseboards.",
    description: null,
    base_price_cents: 31900,
    estimated_hours: 6,
    inclusions: [],
    ideal_use_case:
      "Lease turnovers, new home move-ins, and listing prep.",
    is_active: true,
    sort_order: 3,
  },
  {
    id: "local-recurring",
    slug: "recurring-cleaning",
    name: "Recurring Cleaning",
    short_description:
      "Scheduled visits with frequency discounts to keep your home consistently clean.",
    description: null,
    base_price_cents: 11900,
    estimated_hours: 2.5,
    inclusions: [],
    ideal_use_case:
      "Households that want set-it-and-forget-it cleanliness.",
    is_active: true,
    sort_order: 4,
  },
  {
    id: "local-custom",
    slug: "custom-cleaning",
    name: "Custom Cleaning",
    short_description:
      "Tell us what matters most—we build scope around your home.",
    description: null,
    base_price_cents: 14900,
    estimated_hours: 3,
    inclusions: [],
    ideal_use_case:
      "Homes with specific priorities, rentals, or blended service needs.",
    is_active: true,
    sort_order: 5,
  },
];
