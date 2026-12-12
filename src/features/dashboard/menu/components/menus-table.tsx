"use client";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import React from "react";
import { useGetMenus } from "../services/useQueries";
import MenusRow from "./menus-row";
import { TableLoadingSkeleton } from "@/components/common/loading-skeletons";

const MenusTable = () => {
  const { data, isLoading, isError } = useGetMenus();

  if (isLoading) {
    return <TableLoadingSkeleton rows={5} columns={6} />;
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-destructive/30 p-8 text-center text-sm text-destructive">
        Unable to load menus. Please refresh the page and try again.
      </div>
    );
  }

  if (!data?.length) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        No menus found. Create your first menu to get started.
      </div>
    );
  }

  return (
    <Table className="min-w-[900px]">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Href</TableHead>
          <TableHead>Sub Menu</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>Edit</TableHead>
          <TableHead>Delete</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data?.map((menu) => (
          <MenusRow menu={menu} key={menu.id} />
        ))}
      </TableBody>
    </Table>
  );
};

export default MenusTable;
