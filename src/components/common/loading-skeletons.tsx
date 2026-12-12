import { Skeleton } from "@/components/ui/skeleton";

type TableLoadingSkeletonProps = {
  rows?: number;
  columns?: number;
};

export function TableLoadingSkeleton({
  rows = 5,
  columns = 6,
}: TableLoadingSkeletonProps) {
  const gridStyle = {
    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
  };

  return (
    <div className="space-y-3 rounded-xl border bg-surface p-4">
      <div className="grid gap-4 border-b pb-3" style={gridStyle}>
        {Array.from({ length: columns }, (_, index) => (
          <Skeleton key={`heading-${index}`} className="h-4 w-3/4" />
        ))}
      </div>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <div
          key={`row-${rowIndex}`}
          className="grid items-center gap-4 border-b py-3 last:border-0"
          style={gridStyle}
        >
          {Array.from({ length: columns }, (_, columnIndex) => (
            <Skeleton
              key={`cell-${rowIndex}-${columnIndex}`}
              className={`h-4 ${columnIndex === 0 ? "w-4/5" : "w-2/3"}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function ProductCardsLoadingSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 min-[410px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="rounded-xl border bg-surface p-4">
          <Skeleton className="aspect-[4/3] w-full rounded-lg" />
          <Skeleton className="mt-4 h-3 w-1/3" />
          <Skeleton className="mt-3 h-5 w-4/5" />
          <Skeleton className="mt-4 h-5 w-1/2" />
          <Skeleton className="mt-5 h-10 w-full" />
        </div>
      ))}
    </div>
  );
}

function FormFieldsLoadingSkeleton({ fields = 4 }: { fields?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {Array.from({ length: fields }, (_, index) => (
        <div key={index} className="space-y-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-10 w-full" />
        </div>
      ))}
    </div>
  );
}

export function DashboardPageLoadingSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-40" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="rounded-xl border bg-surface p-5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="mt-4 h-8 w-2/3" />
            <Skeleton className="mt-4 h-3 w-1/2" />
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-surface p-5">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="mt-6 h-64 w-full rounded-lg" />
      </div>
      <div className="rounded-xl border bg-surface p-5">
        <Skeleton className="mb-5 h-6 w-44" />
        <TableLoadingSkeleton rows={4} columns={6} />
      </div>
    </div>
  );
}

export function ShopHomeLoadingSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-10 px-4 py-8">
      <Skeleton className="h-[220px] w-full rounded-2xl sm:h-[320px] lg:h-[420px]" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {Array.from({ length: 7 }, (_, index) => (
          <div key={index} className="rounded-xl border bg-surface p-4">
            <Skeleton className="mx-auto size-12 rounded-lg" />
            <Skeleton className="mx-auto mt-3 h-3 w-2/3" />
          </div>
        ))}
      </div>
      <div className="space-y-5">
        <Skeleton className="h-7 w-44" />
        <ProductCardsLoadingSkeleton count={4} />
      </div>
    </div>
  );
}

export function ProductListingLoadingSkeleton() {
  return (
    <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-5 px-4 py-10">
      <div className="col-span-3 hidden space-y-5 rounded-xl border bg-surface p-5 lg:block">
        <Skeleton className="h-6 w-28" />
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className="space-y-3">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        ))}
      </div>
      <div className="col-span-12 space-y-6 lg:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-10 w-36" />
        </div>
        <ProductCardsLoadingSkeleton count={6} />
      </div>
    </div>
  );
}

export function ProductDetailsLoadingSkeleton() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-8 px-4 py-10">
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Skeleton className="min-h-[360px] rounded-2xl" />
        <div className="space-y-5 rounded-2xl border bg-surface p-6">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
      <Skeleton className="h-40 w-full rounded-2xl" />
      <ProductCardsLoadingSkeleton count={4} />
    </div>
  );
}

export function BlogListingLoadingSkeleton() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-10 px-4 py-10">
      <div className="space-y-3">
        <Skeleton className="h-8 w-52" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
      <div className="space-y-5">
        <Skeleton className="h-7 w-48" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Skeleton className="hidden min-h-80 rounded-xl lg:col-span-3 lg:block" />
        <div className="lg:col-span-9">
          <ProductCardsLoadingSkeleton count={6} />
        </div>
      </div>
    </div>
  );
}

export function BlogDetailsLoadingSkeleton() {
  return (
    <div className="mx-auto max-w-[1000px] space-y-6 px-4 py-10">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-10 w-4/5 max-w-full" />
      <Skeleton className="h-4 w-48" />
      <Skeleton className="aspect-video w-full rounded-2xl" />
      <div className="space-y-3">
        {Array.from({ length: 8 }, (_, index) => (
          <Skeleton key={index} className={`h-4 ${index % 3 === 0 ? "w-4/5" : "w-full"}`} />
        ))}
      </div>
    </div>
  );
}

export function CartPageLoadingSkeleton() {
  return (
    <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-4 py-12 lg:grid-cols-12">
      <div className="space-y-4 rounded-xl border bg-surface p-5 lg:col-span-8">
        <Skeleton className="h-6 w-32" />
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="flex items-center gap-4 border-t py-4">
            <Skeleton className="size-20 shrink-0 rounded-lg" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/3" />
            </div>
            <Skeleton className="h-8 w-24" />
          </div>
        ))}
      </div>
      <div className="h-fit space-y-5 rounded-xl border bg-surface p-5 lg:col-span-4">
        <Skeleton className="h-6 w-36" />
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-4 w-full" />
        ))}
        <Skeleton className="h-11 w-full" />
      </div>
    </div>
  );
}

export function CheckoutPageLoadingSkeleton() {
  return (
    <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-12 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-8">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="space-y-4 rounded-xl border bg-surface p-5">
            <Skeleton className="h-6 w-40" />
            <FormFieldsLoadingSkeleton fields={index === 0 ? 3 : 2} />
          </div>
        ))}
      </div>
      <div className="h-fit space-y-5 rounded-xl border bg-surface p-5 lg:col-span-4">
        <Skeleton className="h-6 w-36" />
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-4 w-full" />
        ))}
        <Skeleton className="h-11 w-full" />
      </div>
    </div>
  );
}

export function AccountDashboardLoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="rounded-xl border bg-surface p-5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-4 h-7 w-2/3" />
            <Skeleton className="mt-3 h-3 w-1/2" />
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-surface p-5">
        <Skeleton className="mb-5 h-6 w-48" />
        <ProductCardsLoadingSkeleton count={4} />
      </div>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    </div>
  );
}

export function AccountSectionLoadingSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-44" />
      <TableLoadingSkeleton rows={5} columns={6} />
    </div>
  );
}

export function AddressCardsLoadingSkeleton() {
  return (
    <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="space-y-4 rounded-xl border bg-surface p-5">
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-9 w-28" />
        </div>
      ))}
    </div>
  );
}

export function AccountFormLoadingSkeleton() {
  return (
    <div className="space-y-8 rounded-xl border bg-surface p-5">
      <div className="space-y-3">
        <Skeleton className="h-6 w-44" />
        <Skeleton className="h-4 w-72 max-w-full" />
        <FormFieldsLoadingSkeleton fields={2} />
      </div>
      <div className="space-y-3 border-t pt-6">
        <Skeleton className="h-6 w-28" />
        <FormFieldsLoadingSkeleton fields={3} />
      </div>
      <Skeleton className="ml-auto h-10 w-32" />
    </div>
  );
}

export function AuthPageLoadingSkeleton() {
  return (
    <div className="relative z-10 flex min-h-screen w-full items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-6 rounded-2xl border bg-background/90 p-8 shadow-xl">
        <Skeleton className="mx-auto h-8 w-36" />
        <Skeleton className="mx-auto h-4 w-52 max-w-full" />
        <FormFieldsLoadingSkeleton fields={2} />
        <Skeleton className="h-11 w-full" />
        <Skeleton className="mx-auto h-4 w-40" />
      </div>
    </div>
  );
}

export function CartItemsLoadingSkeleton() {
  return (
    <div className="space-y-4 p-5">
      {Array.from({ length: 2 }, (_, index) => (
        <div key={index} className="flex items-center gap-4 border-b pb-4 last:border-0">
          <Skeleton className="size-16 shrink-0 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
          </div>
          <Skeleton className="h-8 w-20" />
        </div>
      ))}
    </div>
  );
}

export function TicketDetailsLoadingSkeleton() {
  return (
    <div className="space-y-6 p-4">
      <div className="space-y-3 border-b pb-5">
        <Skeleton className="h-6 w-64 max-w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <div className="space-y-5 py-5">
        <Skeleton className="h-16 w-2/3 rounded-xl" />
        <Skeleton className="ml-auto h-20 w-2/3 rounded-xl" />
        <Skeleton className="h-16 w-1/2 rounded-xl" />
      </div>
      <Skeleton className="h-28 w-full rounded-xl" />
    </div>
  );
}

export function ProductGalleryLoadingSkeleton() {
  return (
    <div className="col-span-12 space-y-5 rounded-2xl border bg-surface p-5 xl:col-span-6">
      <Skeleton className="aspect-video w-full rounded-xl" />
      <div className="grid grid-cols-4 gap-3">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="aspect-video rounded-lg" />
        ))}
      </div>
    </div>
  );
}

export function ProductInfoLoadingSkeleton() {
  return (
    <div className="col-span-12 space-y-5 rounded-2xl border bg-surface p-6 xl:col-span-6">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-8 w-4/5" />
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-20 w-full" />
    </div>
  );
}

export function DashboardShellLoadingSkeleton() {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-64 shrink-0 border-r bg-surface p-5 md:block">
        <Skeleton className="mx-auto h-8 w-32" />
        <div className="mt-10 space-y-4">
          {Array.from({ length: 10 }, (_, index) => (
            <Skeleton key={index} className="h-9 w-full rounded-lg" />
          ))}
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex h-[70px] items-center justify-between border-b bg-surface px-5">
          <Skeleton className="size-9 rounded-md" />
          <Skeleton className="size-10 rounded-full" />
        </div>
        <main className="p-3 md:p-5 lg:p-8">
          <DashboardPageLoadingSkeleton />
        </main>
      </div>
    </div>
  );
}

export function AccountShellLoadingSkeleton() {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-64 shrink-0 border-r bg-surface p-5 md:block">
        <Skeleton className="h-10 w-full rounded-lg" />
        <div className="mt-8 space-y-4">
          {Array.from({ length: 7 }, (_, index) => (
            <Skeleton key={index} className="h-9 w-full rounded-lg" />
          ))}
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex h-15 items-center justify-between border-b bg-surface px-5">
          <Skeleton className="size-8 rounded-md" />
          <div className="flex gap-4">
            <Skeleton className="size-6 rounded-full" />
            <Skeleton className="size-6 rounded-full" />
          </div>
        </div>
        <main className="p-2 md:p-4">
          <AccountDashboardLoadingSkeleton />
        </main>
      </div>
    </div>
  );
}

export function ShopHeaderLoadingSkeleton() {
  return (
    <header className="border-b bg-surface">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-5 px-4">
        <Skeleton className="h-8 w-28 shrink-0" />
        <Skeleton className="h-10 flex-1 rounded-full" />
        <Skeleton className="size-10 shrink-0 rounded-full" />
        <Skeleton className="h-10 w-28 shrink-0 rounded-full" />
      </div>
      <div className="mx-auto flex h-12 max-w-[1400px] items-center gap-6 px-4">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-4 w-20" />
        ))}
      </div>
    </header>
  );
}

export function ShopFooterLoadingSkeleton() {
  return (
    <footer className="mt-15 border-t bg-surface">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-8 px-4 py-14 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="space-y-4">
            <Skeleton className="h-6 w-32" />
            {Array.from({ length: 4 }, (_, lineIndex) => (
              <Skeleton key={lineIndex} className="h-4 w-3/4" />
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}

export function CheckoutSuccessLoadingSkeleton() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl space-y-5 rounded-2xl border bg-surface p-8 text-center shadow-card">
        <Skeleton className="mx-auto size-16 rounded-full" />
        <Skeleton className="mx-auto h-7 w-56 max-w-full" />
        <Skeleton className="mx-auto h-4 w-72 max-w-full" />
        <Skeleton className="mx-auto h-4 w-48 max-w-full" />
        <Skeleton className="mx-auto h-11 w-40" />
      </div>
    </div>
  );
}

export function OrderDetailsLoadingSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-44" />
      <div className="rounded-xl border bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5">
          <div className="space-y-2">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-56 max-w-full" />
          </div>
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
        <div className="grid grid-cols-1 gap-5 py-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-5 w-36" />
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border bg-surface p-5">
        <Skeleton className="mb-5 h-6 w-32" />
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="flex items-center gap-4 border-t py-4">
            <Skeleton className="size-16 shrink-0 rounded-lg" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/3" />
            </div>
            <Skeleton className="h-5 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}
