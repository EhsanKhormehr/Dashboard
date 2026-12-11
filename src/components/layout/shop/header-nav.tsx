import ToggleTheme from "@/components/common/toggle-theme";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { getMenuHref, getSubMenuHref } from "@/lib/menu";
import type { ShopMenu } from "@/types/menu";
import type { ShopCategory } from "@/types/shop";
import { LayoutGrid } from "lucide-react";
import Link from "next/link";

type HeaderNavProps = {
  categories: ShopCategory[];
  menus: ShopMenu[];
};

const HeaderNav = ({ categories, menus }: HeaderNavProps) => {
  return (
    <div className="px-2 md:px-4 xl:px-14 py-2 bg-surface hidden lg:flex items-center justify-between">
      <NavigationMenu viewport={false} className="z-10">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>
              <LayoutGrid className="mr-3" />
              Product Category
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid min-w-56 gap-1 p-2">
                {categories.map((category) => (
                  <li key={category.id}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={`/products?category=${encodeURIComponent(category.slug)}`}
                      >
                        {category.name}
                      </Link>
                    </NavigationMenuLink>
                  </li>
                ))}
                {categories.length === 0 && (
                  <li className="px-3 py-2 text-sm text-muted-foreground">
                    No categories found.
                  </li>
                )}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          {menus.map((menu) => (
            <NavigationMenuItem key={menu.id}>
              {menu.subMenus.length > 0 ? (
                <>
                  <NavigationMenuTrigger>{menu.name}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid min-w-56 gap-1 p-2">
                      <li>
                        <NavigationMenuLink asChild>
                          <Link href={getMenuHref(menu.href)}>
                            {menu.name}
                          </Link>
                        </NavigationMenuLink>
                      </li>
                      {menu.subMenus.map((subMenu) => (
                        <li key={subMenu.id}>
                          <NavigationMenuLink asChild>
                            <Link href={getSubMenuHref(menu.href, subMenu.href)}>
                              {subMenu.name}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </>
              ) : (
                <NavigationMenuLink asChild>
                  <Link href={getMenuHref(menu.href)}>{menu.name}</Link>
                </NavigationMenuLink>
              )}
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      <ToggleTheme />
    </div>
  );
};

export default HeaderNav;
