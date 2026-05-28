import { z } from "zod";

export const quoteInputsSchema = z.object({
  packageSlug: z.string().min(1),
  bedrooms: z.coerce.number().int().min(0).max(12),
  bathrooms: z.coerce.number().min(0).max(12), // allows half-baths (e.g. 2.5)
  homeType: z.enum([
    "apartment",
    "condo",
    "townhome",
    "single_family",
    "large_home",
  ]),
  sqftRange: z.enum(["under_1200", "1200_1800", "1800_2500", "2500_plus"]),
  frequency: z.enum(["one_time", "weekly", "biweekly", "monthly"]),
  addOnIds: z.array(z.string()).default([]),
  condition: z.enum(["light", "standard", "heavy", "restoration"]),
  notes: z.string().max(2000).optional(),
});

export const quoteSubmitSchema = quoteInputsSchema.extend({
  customerName: z.string().min(1).max(200),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(7).max(40),
});

export const bookingCreateSchema = z.object({
  quoteId: z.string().uuid(),
  scheduledDate: z.string().min(8),
  timeWindow: z.string().min(1),
  paymentPreference: z.enum(["full", "deposit"]),
  specialNotes: z.string().max(2000).optional(),
  contact: z.object({
    fullName: z.string().min(1),
    email: z.string().email(),
    phone: z.string().min(7),
  }),
  address: z.object({
    line1: z.string().min(1),
    line2: z.string().optional(),
    city: z.string().min(1),
    state: z.string().min(2).max(2),
    postalCode: z.string().min(3),
  }),
});
