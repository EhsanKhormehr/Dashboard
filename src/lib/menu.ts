export const getMenuHref = (href: string) => {
  const normalizedHref = href.trim();

  if (!normalizedHref) return "/";

  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(normalizedHref)) {
    return normalizedHref;
  }

  return normalizedHref.startsWith("/")
    ? normalizedHref
    : `/${normalizedHref}`;
};

export const getSubMenuHref = (menuHref: string, subMenuHref: string) => {
  const baseHref = getMenuHref(menuHref).replace(/\/+$/, "");
  const childHref = subMenuHref.trim().replace(/^\/+/, "");

  return childHref ? `${baseHref}/${childHref}` : baseHref || "/";
};
