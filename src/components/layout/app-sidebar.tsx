
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLogout } from "@/features/auth/logout/services/useMutation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { ChevronRight, LogOut } from "lucide-react";

import { ROUTE_GROUPS } from "@/config/sidebar.config";

// Check whether current route matches the given href
const isRouteActive = (
  pathname: string,
  href: string,
  exact = false,
) => {
  if (exact) {
    return pathname === href;
  }

  return (
    pathname === href ||
    pathname.startsWith(`${href}/`)
  );
};

export default function AppSidebar() {
  const pathname = usePathname();

  const { mutate: logout, isPending } = useLogout();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-[70px] items-center justify-center">
        <Link href="/dashboard" className="flex items-center justify-center">
          <Image
            src="/LogoLight.png"
            width={129}
            height={27}
            alt="DashStack"
            className="group-data-[collapsible=icon]:hidden"
          />

          <div
            className="
              hidden size-8 items-center justify-center
              rounded-md bg-primary
              font-bold text-primary-foreground
              group-data-[collapsible=icon]:flex
            "
          >
            D
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent
        className="
          px-3
          group-data-[collapsible=icon]:px-2
        "
      >
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu>
              {ROUTE_GROUPS.map((group) => {
                const Icon = group.icon;

                // Single route item
                if (!group.items) {
                  if (!group.href) return null;

                  const isActive = isRouteActive(
                    pathname,
                    group.href,
                    group.href === "/dashboard",
                  );

                  return (
                    <SidebarMenuItem key={group.label}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={group.label}
                        className="
                          my-1 h-10
                          data-[active=true]:bg-primary
                          data-[active=true]:text-primary-foreground
                        "
                      >
                        <Link href={group.href}>
                          <Icon />
                          <span>{group.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                }

                // Check active child routes
                const hasActiveChild = group.items.some((item) =>
                  isRouteActive(
                    pathname,
                    item.href,
                    item.exact,
                  ),
                );

                return (
                  <Collapsible
                    key={group.label}
                    defaultOpen={hasActiveChild}
                    className="group/collapsible"
                  >
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          isActive={hasActiveChild}
                          tooltip={group.label}
                          className="
                            my-1 h-10
                            data-[active=true]:bg-primary/10
                            data-[active=true]:text-primary
                          "
                        >
                          <Icon />

                          <span>{group.label}</span>

                          <ChevronRight
                            className="
                              ml-auto
                              transition-transform
                              duration-200
                              group-data-[state=open]/collapsible:rotate-90
                              group-data-[collapsible=icon]:hidden
                            "
                          />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>

                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {group.items.map((item) => {
                            const ItemIcon = item.icon;

                            const isActive = isRouteActive(
                              pathname,
                              item.href,
                              item.exact,
                            );

                            return (
                              <SidebarMenuSubItem key={item.href}>
                                <SidebarMenuSubButton
                                  asChild
                                  isActive={isActive}
                                >
                                  <Link href={item.href}>
                                    <ItemIcon />
                                    <span>{item.label}</span>
                                  </Link>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            );
                          })}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter
        className="
          px-3 pb-4
          group-data-[collapsible=icon]:px-2
        "
      >
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Logout"
              className="cursor-pointer"
              onClick={() => logout()}
              disabled={isPending}
            >
              <LogOut />

              <span>
                {isPending ? "Logging out..." : "Logout"}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
