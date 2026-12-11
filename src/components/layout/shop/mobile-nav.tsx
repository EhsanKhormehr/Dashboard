"use client";

import { Button } from "@/components/ui/button";
import {
  House,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import HeaderCategory from "./header-category";
import MobielNavForm from "./mobile-nav-form";
import { useMeQuery } from "@/features/auth/me/services/useQueries";

type MobileNavProps = {
  categories: {
    id: string;
    name: string;
    slug: string;
  }[];
};

const MobileNav = ({ categories }: MobileNavProps) => {
  const [open, setOpen] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const lastScrollY = useRef(0);
  const { data } = useMeQuery();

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

      setIsVisible(diff < 0);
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
        <Button asChild variant="ghost">
          <Link href="/" className="py-8" aria-label="Home">
            <House className="size-[25px]" />
          </Link>
        </Button>

        <HeaderCategory
          open={open}
          onOpenChange={setOpen}
          categories={categories}
        />

        <MobielNavForm />

        <Button asChild variant="ghost">
          <Link
            href={data?.user ? "/account" : "/login"}
            className="py-8"
            aria-label="My account"
          >
            <UserRound className="size-[25px]" />
          </Link>
        </Button>

        <Button asChild variant="ghost">
          <Link href="/cart" className="py-8" aria-label="Shopping cart">
            <ShoppingBag className="size-[25px]" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default MobileNav;
