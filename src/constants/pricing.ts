export const PRICING_TIERS = [
  {
    id: "starter",
    name: "Starter",
    price: "Free",
    period: "forever",
    featured: false,
    features: ["Up to 50 members", "Basic attendance", "Manual billing"],
    cta: "Start now",
  },
  {
    id: "pro",
    name: "Pro",
    price: "\u20B9999",
    period: "/month",
    featured: true,
    badge: "Most popular",
    features: [
      "Unlimited members",
      "Automated AI billing",
      "WhatsApp integration",
      "Retention OS",
    ],
    cta: "Elevate my gym",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    featured: false,
    features: [
      "Multi-location sync",
      "White-label apps",
      "Dedicated success manager",
    ],
    cta: "Talk to sales",
  },
] as const;
