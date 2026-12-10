export const LOW_STOCK_THRESHOLD = 5;

export const stockStatusLabels = {
  INSTOCK: "In Stock",
  LOWSTOCK: "Low Stock",
  OUTOFSTOCK: "Out of Stock",
} as const;

export const stockStatusVariants = {
  INSTOCK:
    "border-green-200 bg-green-100 text-green-700 dark:border-green-800 dark:bg-green-900/30 dark:text-green-400",
  LOWSTOCK:
    "border-amber-200 bg-amber-100 text-amber-700 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  OUTOFSTOCK:
    "border-red-200 bg-red-100 text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-400",
} as const;

export const getStockStatus = (stock: number) => {
  if (stock <= 0) return "OUTOFSTOCK";
  if (stock <= LOW_STOCK_THRESHOLD) return "LOWSTOCK";
  return "INSTOCK";
};
