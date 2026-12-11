import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import type { SubMenu } from "@/types/menu";
import { getSubMenuHref } from "@/lib/menu";

type SubMenuTableProps = {
  subMenus: SubMenu[];
  baseHref: string;
};

const SubMenuTable = ({ baseHref, subMenus }: SubMenuTableProps) => {
  return (
    <Table className="min-w-[900px]">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Href</TableHead>
          <TableHead>Created At</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {subMenus.map((submenu) => (
          <TableRow key={submenu.id}>
            <TableCell>{submenu.name}</TableCell>
            <TableCell>
              <Link href={getSubMenuHref(baseHref, submenu.href)}>
                {submenu.href}
              </Link>
            </TableCell>
            <TableCell>
              {new Date(submenu.createdAt).toLocaleDateString()}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default SubMenuTable;
