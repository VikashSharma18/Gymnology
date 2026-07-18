export const OS_NODES = [
  { id: "members", label: "Members", icon: "User", x: 20, y: 15 },
  { id: "payments", label: "Payments", icon: "CreditCard", x: 78, y: 42 },
  { id: "ai", label: "AI Insights", icon: "Sparkles", x: 55, y: 68 },
] as const;

export const OS_EDGES: [string, string][] = [
  ["members", "payments"],
  ["members", "ai"],
  ["payments", "ai"],
];

export const OS_HIGHLIGHTS = [
  "Unified Data Backbone",
  "Real-time Biometric Sync",
  "Omnichannel Communication",
] as const;
