"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import Image from "next/image";
import Link from "next/link";

import { stockSchema } from "../../products/types/schema";
import { useUpdateProductStock } from "../services/useMutation";
import { getStockStatus, stockStatusLabels, stockStatusVariants } from "../lib/stock";

type ProductStockRowProps = {
  id: string;
  name: string;
  price: number;
  category: string;
  thumbnail: string;
  stock: number;
};

export default function ProductStockRow({
  id,
  name,
  price,
  category,
  thumbnail,
  stock,
}: ProductStockRowProps) {
  const [value, setValue] = useState(String(stock));
  const { mutate, isPending } = useUpdateProductStock();
  const status = getStockStatus(stock);
  const parsed = stockSchema.safeParse(
    value.trim() === "" ? NaN : Number(value),
  );

  const submitStock = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!parsed.success || parsed.data === stock || isPending) return;
    mutate({ id, stock: parsed.data, previousStock: stock });
  };

  return (
    <TableRow>
      <TableCell>
        {thumbnail ? (
          <Image
            src={thumbnail}
            width={70}
            height={50}
            alt={name}
            className="w-[70px] h-[50px] object-cover rounded-md"
          />
        ) : (
          <div
            className="w-[70px] h-[50px] rounded-md bg-muted"
            aria-label="No image"
          />
        )}
      </TableCell>
      <TableCell>
        <Link
          href={`/dashboard/products/${id}/edit`}
          className="hover:underline"
        >
          {name}
        </Link>
      </TableCell>
      <TableCell>{category}</TableCell>
      <TableCell>${price.toLocaleString("en-US")}</TableCell>
      <TableCell>{stock}</TableCell>
      <TableCell>
        <Badge className={stockStatusVariants[status]}>
          {stockStatusLabels[status]}
        </Badge>
      </TableCell>
      <TableCell>
        <form onSubmit={submitStock} className="flex items-center gap-2"   autoComplete="off"
>
          <Input
            type="number"
            min={0}
            max={2147483647}
            step={1}
            required
            aria-label={`New stock for ${name}`}
            aria-invalid={!parsed.success}
            className="w-24"
            value={value}
            disabled={isPending}
            onChange={(event) => setValue(event.target.value)}
          />
          <Button
            type="submit"
            variant="outline"
            className="cursor-pointer"
            disabled={isPending || !parsed.success || parsed.data === stock}
          >
            {isPending ? "Saving..." : "Save"}
          </Button>
        </form>
      </TableCell>
    </TableRow>
  );
}
