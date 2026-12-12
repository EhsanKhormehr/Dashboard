export type BannerType = "HERO" | "PROMO";

export type HomeBannerItem = {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl: string;
  type: BannerType;
  sortOrder: number;
};

export type DashboardBanner = HomeBannerItem & {
  isActive: boolean;
};
