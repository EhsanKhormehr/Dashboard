export const SHIPPING_COST = {
  STANDARD: 10,
  EXPRESS: 20,
} as const;

export type DeliveryMethod = keyof typeof SHIPPING_COST;
