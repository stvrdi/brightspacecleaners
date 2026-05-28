import { DEFAULT_PRICING_RULES } from "@/lib/pricing/defaults";
import type {
  PackageRow,
  PricingRules,
  QuoteCalculation,
  QuoteInputs,
  SqftRange,
} from "@/types/domain";

function sqftRangeToUpchargeCents(
  range: SqftRange,
  tiers: PricingRules["sqftTiers"],
): number {
  const tierIndex: Record<SqftRange, number> = {
    under_1200: 0,
    "1200_1800": 1,
    "1800_2500": 2,
    "2500_plus": 3,
  };
  const idx = tierIndex[range];
  return tiers[idx]?.upchargeCents ?? 0;
}

export function parsePricingRules(raw: unknown): PricingRules {
  if (!raw || typeof raw !== "object") return DEFAULT_PRICING_RULES;
  const merged = { ...DEFAULT_PRICING_RULES, ...(raw as Partial<PricingRules>) };
  if (!Array.isArray(merged.sqftTiers) || merged.sqftTiers.length === 0) {
    merged.sqftTiers = DEFAULT_PRICING_RULES.sqftTiers;
  }
  if (!Array.isArray(merged.addOns) || merged.addOns.length === 0) {
    merged.addOns = DEFAULT_PRICING_RULES.addOns;
  }
  return merged;
}

export function calculateQuote(
  pkg: PackageRow,
  rules: PricingRules,
  inputs: QuoteInputs,
): QuoteCalculation {
  const lineItems: QuoteCalculation["lineItems"] = [];

  lineItems.push({
    label: `${pkg.name} base`,
    amountCents: pkg.base_price_cents,
  });

  const extraBeds = Math.max(
    0,
    inputs.bedrooms - rules.baseBedroomsIncluded,
  );
  if (extraBeds > 0) {
    const amount = extraBeds * rules.bedroomUpchargeCents;
    lineItems.push({
      label: `Extra bedrooms (${extraBeds})`,
      amountCents: amount,
    });
  }

  const extraBaths = Math.max(
    0,
    inputs.bathrooms - rules.baseBathroomsIncluded,
  );
  if (extraBaths > 0) {
    const amount = extraBaths * rules.bathroomUpchargeCents;
    lineItems.push({
      label: `Extra bathrooms (${extraBaths})`,
      amountCents: amount,
    });
  }

  const sqftUp = sqftRangeToUpchargeCents(inputs.sqftRange, rules.sqftTiers);
  if (sqftUp > 0) {
    lineItems.push({
      label: "Home size adjustment",
      amountCents: sqftUp,
    });
  }

  const selectedAddOns = rules.addOns.filter((a) =>
    inputs.addOnIds.includes(a.id),
  );
  for (const addOn of selectedAddOns) {
    lineItems.push({
      label: addOn.name,
      amountCents: addOn.priceCents,
    });
  }

  const subtotalCents = lineItems.reduce((sum, item) => sum + item.amountCents, 0);

  const homeMultiplier = rules.homeTypeMultipliers[inputs.homeType] ?? 1;
  const afterHome = Math.round(subtotalCents * homeMultiplier);
  const homeAdjustment = afterHome - subtotalCents;
  if (homeAdjustment !== 0) {
    lineItems.push({
      label: "Home type adjustment",
      amountCents: homeAdjustment,
    });
  }

  const frequencyRate = rules.frequencyDiscounts[inputs.frequency] ?? 0;
  const discountCents = Math.round(afterHome * frequencyRate);

  const afterDiscount = afterHome - discountCents;

  const conditionRate = rules.conditionSurcharges[inputs.condition] ?? 0;
  const surchargeCents = Math.round(afterDiscount * conditionRate);

  const totalCents = afterDiscount + surchargeCents;

  const hoursFromPackage = pkg.estimated_hours ?? 3;
  const sizeHoursBump =
    inputs.sqftRange === "2500_plus"
      ? 1.25
      : inputs.sqftRange === "1800_2500"
        ? 0.75
        : inputs.sqftRange === "1200_1800"
          ? 0.35
          : 0;
  const conditionHoursBump =
    inputs.condition === "heavy"
      ? 0.75
      : inputs.condition === "restoration"
        ? 1.5
        : 0;
  const estimatedHours =
    hoursFromPackage +
    extraBeds * 0.25 +
    extraBaths * 0.35 +
    sizeHoursBump +
    conditionHoursBump +
    selectedAddOns.length * 0.35;

  let depositCents: number | null = null;
  if (rules.depositEnabled) {
    const pct = Math.round((totalCents * rules.depositPercent) / 100);
    depositCents = Math.max(pct, rules.depositMinimumCents);
    if (depositCents > totalCents) depositCents = totalCents;
  }

  return {
    lineItems,
    subtotalCents: afterHome,
    discountCents,
    surchargeCents,
    totalCents,
    estimatedHours: Math.round(estimatedHours * 10) / 10,
    depositCents,
    packageSlug: pkg.slug,
    packageName: pkg.name,
  };
}
