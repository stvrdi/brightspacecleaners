export type BookingStatus =
  | "new"
  | "pending_payment"
  | "confirmed"
  | "completed"
  | "cancelled";

export type PaymentStatus =
  | "pending"
  | "processing"
  | "succeeded"
  | "failed"
  | "refunded"
  | "partially_refunded";

export type PaymentPreference = "full" | "deposit";

export type HomeType =
  | "apartment"
  | "condo"
  | "townhome"
  | "single_family"
  | "large_home";

export type CleaningFrequency =
  | "one_time"
  | "weekly"
  | "biweekly"
  | "monthly";

export type ConditionLevel = "light" | "standard" | "heavy" | "restoration";

export type SqftRange = "under_1200" | "1200_1800" | "1800_2500" | "2500_plus";

export type PackageRow = {
  id: string;
  slug: string;
  name: string;
  short_description: string | null;
  description: string | null;
  base_price_cents: number;
  estimated_hours: number | null;
  inclusions: unknown;
  ideal_use_case: string | null;
  is_active: boolean;
  sort_order: number;
  /** Per-package online booking URL when different from default */
  housecall_booking_url?: string | null;
  housecall_service_id?: string | null;
  /** From package_features when present; else use inclusions JSON on the site */
  featureLabels?: string[];
};

export type HousecallProSettings = {
  defaultBookingUrl: string;
  embedUrl: string;
  embedEnabled: boolean;
  notes?: string;
};

export type CtaSiteConfig = {
  getQuotePath: string;
  bookNowPath: string;
  quoteSuccessMessage: string;
};

export type HeroUiSettings = {
  trustStripEnabled: boolean;
};

export type ServiceAreaRow = {
  id: string;
  name: string;
  slug: string;
  show_on_homepage: boolean;
  show_in_footer: boolean;
  sort_order: number;
  is_active: boolean;
};

export type QuoteLeadStatus =
  | "new"
  | "contacted"
  | "converted"
  | "archived";

export type AddOnRule = {
  id: string;
  name: string;
  priceCents: number;
};

export type SqftTier = {
  maxSqft: number;
  upchargeCents: number;
};

export type PricingRules = {
  baseBedroomsIncluded: number;
  baseBathroomsIncluded: number;
  bedroomUpchargeCents: number;
  bathroomUpchargeCents: number;
  homeTypeMultipliers: Partial<Record<HomeType, number>>;
  sqftTiers: SqftTier[];
  frequencyDiscounts: Partial<Record<CleaningFrequency, number>>;
  conditionSurcharges: Partial<Record<ConditionLevel, number>>;
  addOns: AddOnRule[];
  depositEnabled: boolean;
  depositPercent: number;
  depositMinimumCents: number;
};

export type QuoteInputs = {
  packageSlug: string;
  bedrooms: number;
  bathrooms: number;
  homeType: HomeType;
  sqftRange: SqftRange;
  frequency: CleaningFrequency;
  addOnIds: string[];
  condition: ConditionLevel;
  notes?: string;
};

export type LineItem = {
  label: string;
  amountCents: number;
};

export type QuoteCalculation = {
  lineItems: LineItem[];
  subtotalCents: number;
  discountCents: number;
  surchargeCents: number;
  totalCents: number;
  estimatedHours: number;
  depositCents: number | null;
  packageSlug: string;
  packageName: string;
};

export type NotificationEmails = {
  quoteRecipients: string[];
  bookingRecipients: string[];
  paymentRecipients: string[];
};

export type BusinessSettings = {
  businessName: string;
  phone: string;
  supportEmail: string;
  serviceAreas: string[];
};

export type BookingPaymentSettings = {
  allowDeposit: boolean;
  defaultPaymentPreference: PaymentPreference;
  timeWindows: string[];
  sms: {
    enabled: boolean;
    provider: string | null;
    notes?: string;
  };
};
