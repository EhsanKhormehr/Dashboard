"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { CategoryGetPayload } from "../../../../../generated/prisma/models";

import CategoriesRow from "./categories-row";

type CategoriesTableProps = {
  categories: CategoryGetPayload<{
    include: {
      _count: {
        select: {
          attributes: true;
          products: true;
        };
      };
    };
  }>[];
};

export default function CategoriesTable({ categories }: CategoriesTableProps) {
  return (
    <Table className="min-w-[900px]">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Slug</TableHead>
          <TableHead>Attributes</TableHead>
          <TableHead>Products</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>Edit</TableHead>
          <TableHead>Delete</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {categories.map((category) => (
          <CategoriesRow key={category.id} category={category} />
        ))}

        {categories.length === 0 && (
          <TableRow>
            <TableCell
              colSpan={7}
              className="text-center text-muted-foreground py-6"
            >
              No categories found.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
