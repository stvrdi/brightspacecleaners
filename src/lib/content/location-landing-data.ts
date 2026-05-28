/**
 * City landing pages: unique copy per market (not template-swaps).
 * URLs: /house-cleaning-westlake, /house-cleaning-avon, etc.
 */
export const LOCATION_LANDING_SLUGS = [
  "house-cleaning-westlake",
  "house-cleaning-avon",
  "house-cleaning-bay-village",
  "house-cleaning-north-olmsted",
  "house-cleaning-strongsville",
] as const;

export type LocationLandingSlug = (typeof LOCATION_LANDING_SLUGS)[number];

/** Hero utility links resolved in the view (quote/book get city query params). */
export type LocationHeroTextLink = {
  label: string;
  kind: "packages" | "quote" | "book" | "home";
};

export type LocationLandingData = {
  slug: LocationLandingSlug;
  city: string;
  title: string;
  metaDescription: string;
  heroSubtext: string;
  localIntro: string;
  services: {
    title: string;
    description: string;
  }[];
  whyUs: { title: string; body: string }[];
  processIntro: string;
  serviceArea: string;
  testimonial: { quote: string; attribution: string; place: string };
  closingCta: string;
  processSteps: { title: string; body: string }[];
  /** Optional: extra <p> blocks after main local intro (same section). */
  localIntroExtra?: string[];
  /** Optional: additional H2 + prose block (e.g. local SEO) before services. */
  localSeoBlock?: { h2: string; body: string };
  /** Optional: FAQ (placement order set in the view). */
  faq?: { q: string; a: string }[];
  /** Optional: overrides default "Frequently asked questions" for the FAQ H2. */
  faqTitle?: string;
  /** Optional: short line under hero intro (before trust row). */
  heroReinforcement?: string;
  /** Optional: replaces default hero trust one-liner. */
  heroTrustLine?: string;
  /** Optional: replaces "See packages / return home" row. */
  heroTextLinks?: LocationHeroTextLink[];
  /** Optional: line under primary hero CTAs. */
  ctaSupportLine?: string;
  /** Optional: line under final bottom CTAs. */
  closingCtaSupportLine?: string;
  /** Optional: closing line in "Cleaning built around life" (after localIntro + extras). */
  localIntroClosing?: string;
  /** Optional: H2 for the services <section> (defaults to "Home cleaning services in {city}"). */
  servicesH2Override?: string;
  /** Optional: intro line under the services section H2. */
  servicesIntro?: string;
  /** Optional: intro under "Why… choose us" H2. */
  whyUsIntro?: string;
  /** Optional: trust/SEO line after main service area copy, before the note. */
  serviceAreaTrustLine?: string;
  /** Optional: second paragraph in service area (e.g. edge coverage). */
  serviceAreaNote?: string;
  /** Optional: replaces default closing CTA subtext. */
  closingSubtext?: string;
};

const defaultProcessSteps: { title: string; body: string }[] = [
  { title: "Request your quote", body: "Tell us about rooms, finish level, and timing." },
  { title: "Book a time that fits", body: "Pick a live window—checkout stays fast and clear." },
  { title: "Enjoy a home that feels done", body: "Consistent quality and respectful crews, every visit." },
];

export const LOCATION_LANDING_BY_SLUG: Record<LocationLandingSlug, LocationLandingData> = {
  "house-cleaning-westlake": {
    slug: "house-cleaning-westlake",
    city: "Westlake",
    title: "House Cleaning Westlake, OH | Bright Space Cleaners",
    metaDescription:
      "House cleaning in Westlake, Ohio: home cleaning, deep cleans, and move help. A trusted local cleaning service in Westlake, OH—get a clear quote and book in minutes online.",
    heroSubtext:
      "For house cleaning in Westlake, Ohio, that fits real life, we offer clear scope, on-time West Side teams, and simple online booking. From errands around Crocker Park to the I-90 rush and weeknight family dinners, we help you keep a calm home. Every visit is part of a cleaning service in Westlake, OH you can line up with your week—not a vague promise.",
    heroReinforcement:
      "We provide reliable house cleaning services in Westlake, Ohio with clear pricing and easy online booking.",
    localIntro:
      "Westlake pairs lake access with family-sized homes—bigger entryways, busy kitchens, and four seasons of salt, slush, and kids’ traffic. We work West Side routes every week, so we know which rooms get heavy use first and what to set expectations on before the door opens. You get a plan that matches how you live, not a generic checklist that misses what matters in your home.",
    localIntroExtra: [
      "Whether you are looking for recurring cleaning or a one-time deep clean, we route through Westlake neighborhoods from Crocker Park and the Hilliard Boulevard corridor to Dover Center Road, Bradley Road, and the side streets in between. If you are off a main drag or behind a long driveway, we have seen similar layouts: mud and pet traffic in from the garage, high-touch kitchens after busy weekends, and the little corners that need attention when life speeds up. That local familiarity is why families call us for Westlake home cleaning that feels planned for their address, not a one-size pass.",
    ],
    localIntroClosing:
      "We keep scheduling flexible and expectations clear—so you can protect time for work, family, and weekends without the house sliding backward.",
    localSeoBlock: {
      h2: "Every visit, aligned to your Westlake home",
      body:
        "We offer recurring maintenance, one-time refresh visits, and deeper passes after Ohio winters or before you host. The team focuses on the quote you approved—main-level living, kitchens, baths, and the paths that show when guests walk in. Online booking and clear scope mean you are not left guessing on time or add-ons, whether you are new to the West Side or have lived here for years.",
    },
    servicesH2Override: "House Cleaning Services in Westlake, Ohio",
    servicesIntro:
      "From standard upkeep to deep and move days, our house cleaning services in Westlake are built from your online quote: room-by-room scope, vetted teams, and a schedule that can flex with sports and travel. What you see on the page is what we show up to deliver, so your Westlake home cleaning stays in sync with the plan you already approved.",
    services: [
      {
        title: "Standard cleaning",
        description:
          "Recurring and one-time visits for kitchens, baths, and living areas—priority on the main level and high-touch surfaces that carry pet hair, crumbs, and everyday wear.",
      },
      {
        title: "Deep cleaning",
        description:
          "A fuller pass for baseboards, detail work, and the corners that show after Ohio seasons or when you are catching up from a full calendar—great before hosting or a reset weekend.",
      },
      {
        title: "Move-in & move-out cleaning",
        description:
          "Handoff-ready for new owners, sellers, and lease wrap-ups: honest time estimates, a finish you can stand behind, and a scope tied to the move timeline you are working with.",
      },
    ],
    whyUsIntro:
      "We built Bright Space for busy Westlake homeowners who want a predictable home routine—no mystery fees, no sales pitch in the living room, just crews that follow the work in your approved quote.",
    whyUs: [
      {
        title: "Cleveland-area teams you can recognize",
        body: "Crews run regular West Side routes, so your visit isn’t tacked on from an hour away.",
      },
      {
        title: "Scheduling with real openings",
        body: "Book online, see time windows that fit school drops and I-90 commutes, not a vague call-back.",
      },
      {
        title: "No surprises, just consistent service",
        body: "Clear pricing, reliable scheduling, and no last-minute changes.",
      },
    ],
    processIntro: "A straight path from quote to a clean Westlake home.",
    serviceArea:
      "Serving Westlake and nearby areas including Avon, Bay Village, North Olmsted, and Strongsville. We also work other West Side communities when routing allows—ask when you request your quote and we will confirm honest arrival windows.",
    serviceAreaTrustLine:
      "We're a trusted cleaning service in Westlake, OH and surrounding West Side communities.",
    serviceAreaNote:
      "If you are just outside Westlake, we may still be able to help—request a quote and we will confirm availability quickly.",
    faqTitle: "Frequently Asked Questions About House Cleaning in Westlake, OH",
    faq: [
      {
        q: "How much does house cleaning cost in Westlake, OH?",
        a: "Your total depends on home size, finish level, and add-ons, but some packages on our menu start around {{MIN_PRICE}}. A full quote in a few minutes shows the right scope and price for your home—no obligation to book.",
      },
      {
        q: "Do you offer recurring cleaning in Westlake?",
        a: "Yes. We offer weekly, bi-weekly, and monthly visits (and other intervals that fit your home). What you sign off on in your quote is what we deliver on a rhythm that makes sense for your family.",
      },
      {
        q: "Do I need to be home during the cleaning?",
        a: "You do not have to be. Many Westlake customers leave a key, a code, or access instructions, or meet us the first time and go from there. We are happy to walk through what you prefer for access and security before cleaning day.",
      },
    ],
    heroTrustLine: "Licensed & insured · 5.0-rated local service · Locally operated, Greater Cleveland",
    ctaSupportLine: "Takes less than 2 minutes · No obligation · Instant availability",
    closingCtaSupportLine: "Takes less than 2 minutes · No obligation · Instant availability",
    testimonial: {
      quote:
        "Between a Saturday at Crocker, kids’ games, and the usual I-90 week, the house was always a half step behind. Bright Space was easy to line up, showed up in the window they promised, and the kitchen and hallways finally felt caught up—huge for our schedule.",
      attribution: "Elena M.",
      place: "Westlake, OH",
    },
    closingCta: "Book your house cleaning in Westlake, Ohio today",
    closingSubtext:
      "One-time, recurring, and deep help—serving the West Side and Greater Cleveland. A cleaning service in Westlake, OH with transparent scope, honest time, and booking that does not get in the way of your week.",
    processSteps: defaultProcessSteps,
  },

  "house-cleaning-avon": {
    slug: "house-cleaning-avon",
    city: "Avon",
    title: "House Cleaning Avon, OH | Bright Space Cleaners",
    metaDescription:
      "House cleaning in Avon, Ohio: recurring visits, deep cleans, and move help. A cleaning service in Avon, OH with online quotes, packages, and booking—serving the West Side of Cleveland.",
    heroSubtext:
      "Avon keeps adding new construction and young families, which means open floor plans, busy mudrooms, and weeknights that move fast. For house cleaning in Avon, Ohio, that still feels personal, we match routes across Lorain County, clear arrival windows, and a cleaning service in Avon, OH you can line up with school drops and the Detroit Road run—not a call center in another time zone.",
    heroReinforcement:
      "We provide dependable house cleaning in Avon with clear pricing, easy online booking, and crews who understand newer builds and the wear they collect.",
    localIntro:
      "Avon blends fresh subdivisions with quick trips to the lake and regional parks—so dust, dog paw prints, and garage-to-kitchen traffic show up on real schedules, not a brochure. We scope visits around the rooms that carry the load: wide islands, long hallways, and the entry that sees Ohio weather first. The goal is a home that feels current again without you losing another Saturday to it.",
    localIntroExtra: [
      "Whether you are after recurring cleaning to stay ahead of the week or a one-time deep clean before a move or housewarming, we work neighborhoods along Detroit Road, the French Creek area, and developments toward Avon Lake. Many Avon homes are only a few years old but already busy—recurring help keeps the main level steady, while deep cleaning catches baseboards, edges, and the detail work you skip when life accelerates. That is the rhythm we see when families juggle work in Cleveland and errands closer to home.",
    ],
    localIntroClosing:
      "We keep expectations plain and your calendar in mind, so the house does not fall behind the pace you already run.",
    localSeoBlock: {
      h2: "Cleaning plans for Avon’s newer homes and busy weeks",
      body:
        "We align visits to the quote you approved—kitchens, baths, and the high-traffic paths that show when friends walk in. Recurring or one-time, you see scope before we arrive, and you can add a deeper pass when Ohio seasons or a full calendar call for it. The same local mindset applies from Avon toward Bay Village, Westlake, and North Olmsted when routing allows.",
    },
    servicesH2Override: "House Cleaning Services in Avon, Ohio",
    servicesIntro:
      "Our house cleaning services in Avon are built from your online quote: room list, finish level, and a cadence that can flex with travel and school. Whether you need steady upkeep or a full reset, the cleaning service in Avon, OH you start online is the one we show up to deliver, so your Avon home cleaning stays on track with the plan you picked.",
    services: [
      {
        title: "Standard cleaning",
        description:
          "Recurring and one-time home cleaning in Avon for open layouts, eat-in kitchens, and the main level where kids, pets, and drop zones stack up first.",
      },
      {
        title: "Deep cleaning",
        description:
          "A top-to-bottom pass for trim, ledges, and the details that new builds still collect after busy months—strong before a listing walk-through or a holiday reset.",
      },
      {
        title: "Move-in & move-out cleaning",
        description:
          "Turnover work for new owners, sellers, and renters along Lorain County routes: time tied to your move, so keys and handoffs stay less stressful than the day already is.",
      },
    ],
    whyUsIntro:
      "Bright Space fits Avon’s growth: homeowners who want house cleaning in Avon, Ohio, without the hard sell or last-minute add-ons you did not see on the quote.",
    whyUs: [
      {
        title: "Lorain County routes that make sense",
        body: "We plan visits with honest drive time between Westlake, Avon Lake, and North Ridgeville—so your window is not a guess on the way there.",
      },
      {
        title: "Crews who know newer layouts",
        body: "Tall foyers, long sight lines, and lots of hard surface? We size time to the finish you chose, not a one-bed template from somewhere else.",
      },
      {
        title: "No surprises, just consistent service",
        body: "Clear pricing, reliable scheduling, and no last-minute changes to what you already approved online.",
      },
    ],
    processIntro: "From your quote to a settled Avon home—without the back-and-forth.",
    serviceArea:
      "We serve Avon and often schedule alongside nearby Westlake, Bay Village, North Olmsted, and Strongsville when routing and the day line up. Mention your address in your quote and we will confirm coverage and a realistic visit window. Browse packages anytime, then connect your quote to booking when the plan feels right.",
    serviceAreaTrustLine: "We're a trusted cleaning service in Avon, OH and surrounding areas.",
    serviceAreaNote:
      "If you are just across a town line in Avon Lake or North Ridgeville, we may still be able to help—request a quote and we will confirm quickly.",
    faqTitle: "Frequently Asked Questions About House Cleaning in Avon, OH",
    faq: [
      {
        q: "How much does house cleaning cost in Avon, OH?",
        a: "Your total depends on size, service level, and add-ons, but some packages on our menu start around {{MIN_PRICE}}. A full online quote in a few minutes shows the right number for your Avon home—view packages first if you want to compare, then get a custom total with no obligation to book.",
      },
      {
        q: "Do you offer recurring cleaning in Avon?",
        a: "Yes. Choose weekly, bi-weekly, or monthly cadences (or another rhythm that matches your home). The scope you sign off on in your quote is the scope we follow visit after visit.",
      },
      {
        q: "Do I need to be home during the cleaning?",
        a: "Not necessarily. Many Avon customers share a code, a lockbox, or meet us the first time and go from there. We will align on access and security in advance so the day works for you.",
      },
    ],
    heroTrustLine: "Licensed & insured · 5.0-rated local service · Locally operated, Greater Cleveland",
    ctaSupportLine: "Takes less than 2 minutes · No obligation · Instant availability",
    closingCtaSupportLine: "Takes less than 2 minutes · No obligation · Instant availability",
    testimonial: {
      quote:
        "We moved into a new build off Detroit and the dust never seemed to end between unpacking and driving to practices. Having someone who knew Avon and could book online saved our weekends—stairs and the kitchen finally felt like ours again, not a construction zone.",
      attribution: "Marcus T.",
      place: "Avon, OH",
    },
    closingCta: "Book your house cleaning in Avon, Ohio today",
    closingSubtext:
      "Recurring, deep, and move help for Greater Cleveland. A cleaning service in Avon, OH with clear scope, honest time, and packages you can review before you book.",
    processSteps: [
      {
        title: "Share your home",
        body: "Tell us about rooms, finish, and how often you want help so your house cleaning in Avon is priced for the real job.",
      },
      {
        title: "Pick a time that fits",
        body: "Choose a live window that lines up with work and family—checkout stays direct when you are ready to book through our system.",
      },
      {
        title: "Keep the same standard",
        body: "Respectful crews, consistent checklists, and a home that feels one step calmer when you walk in the door.",
      },
    ],
  },

  "house-cleaning-bay-village": {
    slug: "house-cleaning-bay-village",
    city: "Bay Village",
    title: "House Cleaning Bay Village, OH | Bright Space Cleaners",
    metaDescription:
      "House cleaning in Bay Village, Ohio: refined recurring care, deep cleaning, and move help. A cleaning service in Bay Village, OH with clear quotes, packages, and online booking on the West Side.",
    heroSubtext:
      "Between Lake Road evenings and tree-lined side streets, Bay Village rewards attention to detail. For house cleaning in Bay Village, Ohio, that matches the way homes here are loved and lived in, we bring unhurried standards, vetted teams, and a cleaning service in Bay Village, OH you can schedule like any other part of a full week—without the noise of a far-off call queue.",
    heroReinforcement:
      "We provide thoughtful house cleaning in Bay Village with clear pricing, polished execution, and easy online booking that respects your time.",
    localIntro:
      "Bay Village homes—colonials, cedar accents, and quiet lots—tend to show wear in the same thoughtful places: built-ins, stair rails, and the back hall everyone uses. We treat those finishes with care and keep communication understated: what you book is the work you get, tuned to a community where neighbors actually notice the difference between tidy and done.",
    localIntroExtra: [
      "Whether you are setting up recurring cleaning to keep trim and woodwork fresh, or a one-time deep clean before guests and holidays, we work along Lake Road, toward the Cahoon and Wolf park areas, and the interior blocks where kids and dogs loop through the same mudroom paths. A steady cadence helps after lake-effect weeks; a deeper pass catches what quick tidies never reach when life stays full.",
    ],
    localIntroClosing:
      "We align each visit to your quote so the first floor, the back of the house, and the details you care about get attention in the right order.",
    localSeoBlock: {
      h2: "Polished, predictable care for West Side homes",
      body:
        "Recurring and one-time visits are scoped from your online quote—kitchens, baths, and the rooms that set the tone when someone walks in. We keep routes sensible so Bay Village is not a distant pin on a map, and you can add a booking after you are happy with your package and price. We also work closely with customers in Westlake, Rocky River, and Avon when the schedule allows.",
    },
    servicesH2Override: "House Cleaning Services in Bay Village, Ohio",
    servicesIntro:
      "From careful recurring upkeep to a full deep cleaning when the calendar flips, our house cleaning services in Bay Village focus on woodwork, floors, and sunlit rooms that should feel settled, not stressed. The cleaning service in Bay Village, OH you start online is the one we perform—so Bay Village home cleaning stays on brief, on time, and on brand with how you want your home to feel.",
    services: [
      {
        title: "Standard cleaning",
        description:
          "Refined, recurring and one-time home cleaning in Bay Village for high-visibility areas—dining, living, and the kitchen people gather in before they ever see the rest of the house.",
      },
      {
        title: "Deep cleaning",
        description:
          "A full reset for baseboards, glass, and built-ins that collect pollen, pet hair, and winter grit—strong before open houses, summer visitors, or when the seasons turn.",
      },
      {
        title: "Move-in & move-out cleaning",
        description:
          "Elegant handoffs for Lake Road and interior streets: careful timing, a finish you can show with confidence, and a scope that keeps moving day about your family, not the last broom pass.",
      },
    ],
    whyUsIntro:
      "We serve homeowners in Bay Village who want house cleaning in Bay Village, Ohio, that is calm, direct, and never louder than the home itself.",
    whyUs: [
      {
        title: "Unhurried West Side attention",
        body: "We build time for the trim, the stairs, and the quiet streets we drive—so your visit is not a rushed sweep from a random ZIP code.",
      },
      {
        title: "Transparent booking and follow-through",
        body: "Real openings, clear scope on the page, and updates you can use when life between the lake and work gets full.",
      },
      {
        title: "No surprises, just consistent service",
        body: "Clear pricing, reliable scheduling, and no last-minute changes to what you already approved in your quote.",
      },
    ],
    processIntro: "Three clear steps from a custom quote to a Bay Village home that feels in order again.",
    serviceArea:
      "Proud to serve Bay Village and nearby Westlake, Rocky River, and Avon, with days planned around the West Side. When you request a quote, we will confirm the route and your window, and you can start from packages to compare, then book when you are ready.",
    serviceAreaTrustLine: "We're a trusted cleaning service in Bay Village, OH and surrounding areas.",
    serviceAreaNote:
      "If your address is just outside the village line toward Westlake, ask in your quote—we will confirm if we can help the same week.",
    faqTitle: "Frequently Asked Questions About House Cleaning in Bay Village, OH",
    faq: [
      {
        q: "How much does house cleaning cost in Bay Village, OH?",
        a: "Your total depends on size, service level, and add-ons, but some packages on our menu start around {{MIN_PRICE}}. A full online quote in a few minutes shows the right amount for your home—start with packages if you like, then get a custom total; no pressure to book until it fits.",
      },
      {
        q: "Do you offer recurring cleaning in Bay Village?",
        a: "Yes. Weekly, bi-weekly, and monthly options are available, along with other intervals that work with travel and family schedules. The plan you sign off on is the plan we follow on every visit.",
      },
      {
        q: "Do I need to be home during the cleaning?",
        a: "You can be away if you prefer. Many Bay Village clients share a lockbox, garage code, or meet us the first time—whatever feels right for you and the home. We will confirm access and security before we arrive.",
      },
    ],
    heroTrustLine: "Licensed & insured · 5.0-rated local service · Locally operated, Greater Cleveland",
    ctaSupportLine: "Takes less than 2 minutes · No obligation · Instant availability",
    closingCtaSupportLine: "Takes less than 2 minutes · No obligation · Instant availability",
    testimonial: {
      quote:
        "We had parents coming from out of state and wanted Lake Road to feel calm, not staged. I booked from my phone after looking at packages, the crew was quiet on our block, and the first floor—built-ins, kitchen, the hall to the back—finally felt like we could breathe before they arrived.",
      attribution: "Priya S.",
      place: "Bay Village, OH",
    },
    closingCta: "Book your house cleaning in Bay Village, Ohio today",
    closingSubtext:
      "Recurring, deep, and move-day help for Greater Cleveland. A cleaning service in Bay Village, OH with the same transparent scope in your online quote, quote-to-booking flow, and respect for the neighborhood you chose.",
    processSteps: [
      {
        title: "Build your scope",
        body: "Share rooms, woodwork, and how often you want help so house cleaning in Bay Village is priced to the work, not a generic square-foot guess.",
      },
      {
        title: "Choose the visit window",
        body: "Pick a time that fits the lake, school, and your office days—then complete booking in the same system when you are ready.",
      },
      {
        title: "Walk in to a settled home",
        body: "Consistent quality and straightforward communication so the finish matches what you expect from a home on these streets.",
      },
    ],
  },

  "house-cleaning-north-olmsted": {
    slug: "house-cleaning-north-olmsted",
    city: "North Olmsted",
    title: "House Cleaning North Olmsted, OH | Bright Space Cleaners",
    metaDescription:
      "House cleaning in North Olmsted, Ohio: recurring visits, deep cleans, and move help. A cleaning service in North Olmsted, OH with online booking—West Side of Greater Cleveland, near I-90 and the airport.",
    heroSubtext:
      "I-90, Great Northern errands, and airport runs can erase a week before you see the house. For house cleaning in North Olmsted, Ohio, that actually fits split shifts, roommates, and full houses, we keep Lorain and Cuyahoga routes practical and offer a cleaning service in North Olmsted, OH you can book without playing phone tag after a long day.",
    heroReinforcement:
      "We provide steady house cleaning in North Olmsted with honest pricing, quick online booking, and crews that know ranch layouts, two-story plans, and busy entries.",
    localIntro:
      "North Olmsted mixes quiet streets with the pace of a busy corridor: some homes are empty at midday, others never slow down. We ask which floors matter first, how pets and kids use the space, and what “done” looks like in the time you have. That is how a visit does real work in your kitchen, stairs, and mudroom instead of skimming a checklist.",
    localIntroExtra: [
      "Whether you need recurring cleaning to keep up with double shifts and after-school activities, or a one-time deep clean after a long trip or a packed month, we work around Lorain Road, the Great Northern area, and neighborhoods toward Olmsted Falls. Recurring visits hold the line on clutter and floors; a deep pass tackles vents, baseboards, and the corners that do not get touched during a quick reset.",
    ],
    localIntroClosing:
      "We keep the plan tied to the quote, so you always know which rooms the visit is meant to cover before we pull in the drive.",
    localSeoBlock: {
      h2: "A cleaning rhythm that matches North Olmsted’s mixed schedules",
      body:
        "Recurring, one-time, and deeper visits are built from the same online scope you approve. We route with Brook Park, Fairview Park, and travel to Westlake in mind when the calendar allows, so your window is not fiction on a map. Get a custom quote, align it with packages, and move to booking when the numbers feel right for your home.",
    },
    servicesH2Override: "House Cleaning Services in North Olmsted, Ohio",
    servicesIntro:
      "From steady house cleaning in North Olmsted to a full deep cleaning when the calendar unravels, we align scope with how your household actually lives. The cleaning service in North Olmsted, OH you lock in online is the work we deliver—so North Olmsted home cleaning stays in sync with work, family, and the routes you already run.",
    services: [
      {
        title: "Standard cleaning",
        description:
          "Recurring and one-time help for the rooms that get shared by roommates, parents, and kids—entries, kitchen, and the main bath everyone hits before the day starts.",
      },
      {
        title: "Deep cleaning",
        description:
          "A heavier pass after travel, a renovation wrap-up, or a season of boots and dog hair: detail on trim, ledges, and the spots time pressure usually skips.",
      },
      {
        title: "Move-in & move-out cleaning",
        description:
          "Turnover for apartments near the corridor and ranches on calmer side streets: honest hours, a handoff you can show a landlord or buyer, and a timeline that respects moving day reality.",
      },
    ],
    whyUsIntro:
      "Bright Space is for North Olmsted residents who need house cleaning in North Olmsted, Ohio, that respects mixed households and work schedules, not a one-template national script.",
    whyUs: [
      {
        title: "West Side routes with real travel time",
        body: "We book around I-90, the airport, and the drive between Westlake, Fairview Park, and Olmsted Falls so your visit window is not a best guess.",
      },
      {
        title: "Quote-first, always",
        body: "Scope and price sit in writing before the crew is dispatched—so you are not renegotiating on the stoop at five o’clock.",
      },
      {
        title: "No surprises, just consistent service",
        body: "Clear pricing, reliable scheduling, and no last-minute changes to what you already approved in your online quote.",
      },
    ],
    processIntro: "Request a custom quote, choose a time, and get a home that finally feels current again.",
    serviceArea:
      "We serve North Olmsted and often coordinate with Westlake, Fairview Park, Olmsted Falls, and Brook Park depending on the day. Share your address in the quote, explore packages to compare, and we will align coverage with your window. Strongsville and Avon are also in our network when routes line up—ask in your form.",
    serviceAreaTrustLine: "We're a trusted cleaning service in North Olmsted, OH and surrounding areas.",
    serviceAreaNote:
      "On the edge of Brook Park or near the airport? Request a quote—we will let you know right away if we can fit your home into the same week.",
    faqTitle: "Frequently Asked Questions About House Cleaning in North Olmsted, OH",
    faq: [
      {
        q: "How much does house cleaning cost in North Olmsted, OH?",
        a: "Cost reflects size, finish, and add-ons, but some packages start around {{MIN_PRICE}}. A few minutes online shows the full number for your North Olmsted home—use packages to orient, then your custom quote, with no pressure to book until it fits the budget.",
      },
      {
        q: "Do you offer recurring cleaning in North Olmsted?",
        a: "Yes. Weekly, bi-weekly, and monthly plans are all available, along with other cadences for odd shifts or roommates. The scope in your signed quote is what you get every time.",
      },
      {
        q: "Do I need to be home during the cleaning?",
        a: "Not if you do not want to be. North Olmsted customers often use codes, garage access, or a first visit meet-and-greet. Tell us what you are comfortable with and we will lock it in before cleaning day.",
      },
    ],
    heroTrustLine: "Licensed & insured · 5.0-rated local service · Locally operated, Greater Cleveland",
    ctaSupportLine: "Takes less than 2 minutes · No obligation · Instant availability",
    closingCtaSupportLine: "Takes less than 2 minutes · No obligation · Instant availability",
    testimonial: {
      quote:
        "With shift work and flights out of Hopkins, the house was always a day behind. After we set bi-weekly visits, the mudroom, stairs, and kitchen finally felt caught up the same day I got home—not pushed to a Sunday we never had.",
      attribution: "Renee C.",
      place: "North Olmsted, OH",
    },
    closingCta: "Book your house cleaning in North Olmsted, Ohio today",
    closingSubtext:
      "Recurring, deep, and move help for Greater Cleveland. A cleaning service in North Olmsted, OH with honest scope, packages you can read first, and booking that respects how your week really runs.",
    processSteps: [
      {
        title: "Get a custom total",
        body: "Describe rooms, people, and pets so your house cleaning in North Olmsted is priced to what you need—not a one-line estimate from a form letter.",
      },
      {
        title: "Lock a time",
        body: "Pick a window that works around the mall, the airport, or the commute—book when you are ready after you like the number.",
      },
      {
        title: "Come home to a plan you trust",
        body: "Crews who know mixed households and the wear on these streets, every visit in line with your quote.",
      },
    ],
  },

  "house-cleaning-strongsville": {
    slug: "house-cleaning-strongsville",
    city: "Strongsville",
    title: "House Cleaning Strongsville, OH | Bright Space Cleaners",
    metaDescription:
      "House cleaning in Strongsville, Ohio: family-friendly recurring visits, deep cleans, and move help. A cleaning service in Strongsville, OH with online quotes, packages, and booking in Greater Cleveland.",
    heroSubtext:
      "From South Park runs to rec fields and the school week grind, Strongsville families move fast. For house cleaning in Strongsville, Ohio, that actually keeps the house in the same week as your schedule, we bring vetted West Side teams, a cleaning service in Strongsville, OH you can start online, and no mystery scope when the crew knocks on the door.",
    heroReinforcement:
      "We provide family-friendly house cleaning in Strongsville with clear pricing, simple booking, and help for busy kitchens, hallways, and the rooms kids actually use.",
    localIntro:
      "Larger lots, basements, and back doors that see cleats and boots—Strongsville homes collect real life, not just dust. We ask who is home, which floor matters first, and how pets and sports gear move through the space. The plan is always yours: a steady main level, a reset for the week everyone is on the road, or a detailed pass when the calendar finally cracks open.",
    localIntroExtra: [
      "Whether you are looking for recurring cleaning to stay ahead of sports seasons or a one-time deep clean before relatives pack the guest rooms, we work near Pearl Road, the SouthPark area, and the neighborhoods that feed Strongsville’s schools. Recurring help keeps the kitchen and main bath from going feral; deep cleaning sweeps the overlooked spots after muddy August or a month of back-to-back weekends.",
    ],
    localIntroClosing:
      "We size every visit to the home you actually live in—so expectations match the layout, the kids, and the finish you care about most.",
    localSeoBlock: {
      h2: "Built for full schedules and full houses",
      body:
        "Recurring, one-time, and deeper services follow the same approved quote, whether you are on a big lot, a newer build, or a well-loved two-story. We connect Strongsville with Westlake, Avon, and other West Side days when the route lines up, and you can start with packages, move to a custom total, and book when the plan fits.",
    },
    servicesH2Override: "House Cleaning Services in Strongsville, Ohio",
    servicesIntro:
      "From weekly upkeep to a deep clean before the holidays, our house cleaning services in Strongsville cover the high-traffic heart of the home. The cleaning service in Strongsville, OH you set up online is the one we run with—so Strongsville home cleaning lines up with practice schedules, not an imaginary one-size home.",
    services: [
      {
        title: "Standard cleaning",
        description:
          "Recurring and one-time cleaning for the rooms your family actually lives in—open kitchens, back halls, and the main bath that never quite dries out during sports season.",
      },
      {
        title: "Deep cleaning",
        description:
          "Seasonal or event-driven resets: appliances, high shelves, and the build-up that hides in plain sight when everyone is in motion Monday through Sunday.",
      },
      {
        title: "Move-in & move-out cleaning",
        description:
          "Handoffs for new builds, resales, and lease ends along southern Cuyahoga routes: hours tied to your move, not a panic phone call the day before the truck shows up.",
      },
    ],
    whyUsIntro:
      "We built this for Strongsville parents and busy households who need house cleaning in Strongsville, Ohio, that is consistent, not flashy—and never a different story at the door than what you saw online.",
    whyUs: [
      {
        title: "Suburban families, not a spreadsheet row",
        body: "We size time to basements, pets, and the traffic patterns kids create—not a one-bedroom template from out of state.",
      },
      {
        title: "You choose the pace",
        body: "One big reset, a bi-weekly rhythm, or a single rescue visit—book what the week can handle, and stay on the same approved scope.",
      },
      {
        title: "No surprises, just consistent service",
        body: "Clear pricing, reliable scheduling, and no last-minute add-ons to the plan you already signed off on.",
      },
    ],
    processIntro: "From an honest total to a home that feels one layer calmer for your family.",
    serviceArea:
      "We serve Strongsville and regularly coordinate with North Royalton, Brunswick, and Medina County addresses when the route allows, plus West Side neighbors like Westlake and North Olmsted on shared service days. Start with a quote, peek at packages to orient price, and we will confirm your week and your coverage together.",
    serviceAreaTrustLine: "We're a trusted cleaning service in Strongsville, OH and surrounding areas.",
    serviceAreaNote:
      "Right on the edge of the city with a Brunswick address? Send a quote—we will tell you whether we can include you on the same southern West Side run.",
    faqTitle: "Frequently Asked Questions About House Cleaning in Strongsville, OH",
    faq: [
      {
        q: "How much does house cleaning cost in Strongsville, OH?",
        a: "Rates depend on home size, how deep you go, and add-ons, but our menu includes plans from about {{MIN_PRICE}} for the right home. A full quote in minutes shows your Strongsville total—use packages to compare, then get the custom number before you book.",
      },
      {
        q: "Do you offer recurring cleaning in Strongsville?",
        a: "Yes. Weekly, bi-weekly, and monthly are all on the table, with other options for sports-heavy seasons. What you sign in your quote is what we do every visit—no moving goalposts after you book online.",
      },
      {
        q: "Do I need to be home during the cleaning?",
        a: "You choose. Many families give garage codes or meet the crew once; others are home the whole time. We will align on access, pets, and kids’ schedules so the day feels easy, not improvised.",
      },
    ],
    heroTrustLine: "Licensed & insured · 5.0-rated local service · Locally operated, Greater Cleveland",
    ctaSupportLine: "Takes less than 2 minutes · No obligation · Instant availability",
    closingCtaSupportLine: "Takes less than 2 minutes · No obligation · Instant availability",
    testimonial: {
      quote:
        "Between two travel teams and Sunday meals at the in-laws, the mudroom and kitchen were never in the same week as our calendar. Booking online was quick, the quote matched the visit, and the kids finally had a table that did not feel sticky from Tuesday’s snacks.",
      attribution: "Amanda R.",
      place: "Strongsville, OH",
    },
    closingCta: "Book your house cleaning in Strongsville, Ohio today",
    closingSubtext:
      "Recurring, deep, and move help for Greater Cleveland families. A cleaning service in Strongsville, OH with honest scope, packages you can read first, and the same path from quote to booking for every home we serve.",
    processSteps: [
      {
        title: "Size your home honestly",
        body: "Tell us about kids, pets, and square footage you actually use so house cleaning in Strongsville is priced to real life.",
      },
      {
        title: "Book the window you need",
        body: "Pick a time that fits around South Park, school, and work—lock it in the same system once you are happy with the number.",
      },
      {
        title: "Keep the same finish",
        body: "Respectful crews, steady standards, and a home that does not get pushed to the next weekend again.",
      },
    ],
  },
};

export function isLocationLandingSlug(
  s: string,
): s is LocationLandingSlug {
  return (LOCATION_LANDING_SLUGS as readonly string[]).includes(s);
}

export function getLocationLandingData(
  slug: string,
): LocationLandingData | null {
  if (!isLocationLandingSlug(slug)) return null;
  return LOCATION_LANDING_BY_SLUG[slug];
}
