import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { LayoutGrid } from "lucide-react";
import Link from "next/link";
import React from "react";
import ToggleTheme from "@/components/common/toggle-theme";

type HeaderNavProps = {
  categories: {
    id: string;
    name: string;
    slug: string;
  }[];
};

const HeaderNav = ({ categories }: HeaderNavProps) => {
  return (
    <div className="px-2 md:px-4 xl:px-14 py-2 bg-surface hidden lg:flex items-center justify-between">
      <NavigationMenu viewport={false} className="hidden lg:flex z-10">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>
              <LayoutGrid className="mr-3" />
              Product Category
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[420px] grid-cols-2 gap-2 p-2">
                {categories.map((category) => (
                  <li key={category.id}>
                    <NavigationMenuLink asChild>
                      <Link href={`/products?category=${encodeURIComponent(category.slug)}`}>
                        {category.name}
                      </Link>
                    </NavigationMenuLink>
                  </li>
                ))}
                {!categories.length && (
                  <li className="col-span-2 px-3 py-2 text-sm text-muted-foreground">
                    No categories available.
                  </li>
                )}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/">Home</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/products">All Products</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/#contact">Contact Us</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/#about">About Us</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <ToggleTheme />
    </div>
  );
};

export default HeaderNav;
