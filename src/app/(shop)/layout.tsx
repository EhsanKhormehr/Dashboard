import { Suspense, type ReactNode } from "react";
import ShopTopBar from "@/components/layout/shop/shop-header";
import ShopFooter from "@/components/layout/shop/shop-footer";
import {
  ShopFooterLoadingSkeleton,
  ShopHeaderLoadingSkeleton,
} from "@/components/common/loading-skeletons";

export const dynamic = "force-dynamic";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <Suspense fallback={<ShopHeaderLoadingSkeleton />}>
        <ShopTopBar />
      </Suspense>
      {children}
      <Suspense fallback={<ShopFooterLoadingSkeleton />}>
        <ShopFooter />
      </Suspense>
    </div>
  );
};

export default Layout;
