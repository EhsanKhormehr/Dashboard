export type BlogCategoryOption = {
  name: string;
  slug: string;
};

export const slugifyBlogCategory = (category: string) =>
  category
    .trim()
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");

export const formatBlogCategoryLabel = (category: string) =>
  category
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toLocaleUpperCase());
