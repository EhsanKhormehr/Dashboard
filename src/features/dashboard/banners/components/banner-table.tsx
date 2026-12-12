"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ConfirmDialog from "@/components/common/confirm-dialog";
import type { DashboardBanner } from "@/types/banner";
import {
  useDeleteBanner,
  useToggleBannerActive,
} from "../services/useMutation";

type BannerTableProps = {
  banners: DashboardBanner[];
};

const BannerTable = ({ banners }: BannerTableProps) => {
  const { mutate: deleteBanner } = useDeleteBanner();
  const { mutate: toggleBannerActive, isPending: isToggling } =
    useToggleBannerActive();

  if (banners.length === 0) {
    return (
      <div className="rounded-xl border border-dashed p-10 text-center">
        <p className="font-medium">No banners found.</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Create your first banner to manage the storefront homepage.
        </p>
      </div>
    );
  }

  return (
    <Table className="min-w-[900px]">
      <TableHeader>
        <TableRow>
          <TableHead>Preview</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Link</TableHead>
          <TableHead>Order</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Active</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {banners.map((banner) => (
          <TableRow key={banner.id}>
            <TableCell>
              <Image
                src={banner.imageUrl}
                alt={banner.title}
                width={160}
                height={64}
                className="h-14 w-32 rounded-md border object-contain"
              />
            </TableCell>
            <TableCell className="max-w-[180px] truncate font-medium">
              {banner.title}
            </TableCell>
            <TableCell>
              <Badge variant="outline">
                {banner.type === "HERO" ? "Main Slider" : "Promo"}
              </Badge>
            </TableCell>
            <TableCell className="max-w-[180px] truncate text-muted-foreground">
              {banner.linkUrl}
            </TableCell>
            <TableCell>{banner.sortOrder}</TableCell>
            <TableCell>
              <Badge variant={banner.isActive ? "default" : "secondary"}>
                {banner.isActive ? "Active" : "Inactive"}
              </Badge>
            </TableCell>
            <TableCell>
              <Switch
                checked={banner.isActive}
                onCheckedChange={(checked) =>
                  toggleBannerActive({ id: banner.id, isActive: checked })
                }
                disabled={isToggling}
                aria-label={`${banner.isActive ? "Disable" : "Enable"} ${banner.title}`}
              />
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Button asChild size="sm" variant="outline">
                  <Link href={`/dashboard/banners/${banner.id}/edit`}>Edit</Link>
                </Button>
                <ConfirmDialog
                  trigger={
                    <Button size="sm" variant="destructive">
                      Delete
                    </Button>
                  }
                  title="Delete banner?"
                  description="This banner will be permanently removed from the homepage."
                  cancelText="Cancel"
                  confirmText="Delete"
                  cancelVariant="outline"
                  confirmVariant="destructive"
                  onConfirm={() => deleteBanner(banner.id)}
                />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default BannerTable;
