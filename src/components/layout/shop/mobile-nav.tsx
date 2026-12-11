"use client";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getMenuHref, getSubMenuHref } from "@/lib/menu";
import { useMeQuery } from "@/features/auth/me/services/useQueries";
import { useGetCart } from "@/features/shop/cart/services/useQueries";
import type { ShopMenu } from "@/types/menu";
import type { ShopCategory } from "@/types/shop";
import { Menu as MenuIcon, ShoppingBag, UserRound } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import HeaderCategory from "./header-category";
import MobielNavForm from "./mobile-nav-form";

type MobileNavProps = {
  categories: ShopCategory[];
  menus: ShopMenu[];
};

const MobileNav = ({ categories, menus }: MobileNavProps) => {
  const [open, setOpen] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const { data: me } = useMeQuery();
  const { data: cart } = useGetCart(Boolean(me?.user));
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY.current;

      if (currentScrollY < 80) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (Math.abs(diff) < 8) return;

      if (diff > 0) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`fixed left-0 right-0 bg-surface/60 backdrop-blur-[4px] shadow-card mx-2 md:mx-4 rounded-full lg:hidden z-10 transition-all ${isVisible ? "bottom-4" : "-bottom-20"}`}
    >
      <div className="grid grid-cols-5">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" className="py-8" aria-label="Open menu">
              <MenuIcon className="size-[25px]" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="bottom"
            className="rounded-t-3xl mx-4 shadow-card !h-[72vh] bg-surface/90"
          >
            <SheetHeader className="border-b border-black/20">
              <SheetTitle className="font-bold">Menu</SheetTitle>
            </SheetHeader>
            <ScrollArea className="h-[61vh] px-4">
              <ul className="space-y-2 py-3">
                {menus.map((menu) => (
                  <li key={menu.id}>
                    <Link
                      href={getMenuHref(menu.href)}
                      className="block rounded-md px-3 py-2 font-semibold hover:bg-background"
                    >
                      {menu.name}
                    </Link>
                    {menu.subMenus.length > 0 && (
                      <ul className="ml-4 border-l pl-3">
                        {menu.subMenus.map((subMenu) => (
                          <li key={subMenu.id}>
                            <Link
                              href={getSubMenuHref(menu.href, subMenu.href)}
                              className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-background hover:text-foreground"
                            >
                              {subMenu.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                {menus.length === 0 && (
                  <li className="py-4 text-sm text-muted-foreground">
                    No menu items found.
                  </li>
                )}
              </ul>
            </ScrollArea>
          </SheetContent>
        </Sheet>

        <HeaderCategory
          categories={categories}
          open={open}
          onOpenChange={setOpen}
        />

        <MobielNavForm />

        <Button asChild variant="ghost">
          <Link href="/profile" className="py-8">
            <UserRound className="size-[25px]" />
          </Link>
        </Button>

        <Button asChild variant="ghost">
          <Link href="/cart" className="relative py-8">
            <ShoppingBag className="size-[25px]" />
            {Boolean(me?.user && cart?.itemCount) && (
              <span className="absolute right-1 top-2 flex min-w-5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold leading-5 text-white">
                {cart?.itemCount}
              </span>
            )}
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default MobileNav;
