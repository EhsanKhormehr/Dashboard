"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import Link from "next/link";
import ConfirmDialog from "@/components/common/confirm-dialog";
import { useDeleteBlogTag } from "../services/useMutation";

import type { BlogTagGetPayload } from "../../../../../generated/prisma/models";

type BlogTagsTableProps = {
  tags: BlogTagGetPayload<{}>[];
};

const BlogTagsTable = ({ tags }: BlogTagsTableProps) => {
  const { mutate: deleteTag } = useDeleteBlogTag();

  return (
    <Table className="min-w-[900px]">
      <TableHeader>
        <TableRow>
          <TableHead>Id</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Slug</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>Updated At</TableHead>
          <TableHead>Edit</TableHead>
          <TableHead>Delete</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {tags.map((tag) => (
          <TableRow key={tag.id}>
            <TableCell>{tag.id}</TableCell>
            <TableCell>{tag.name}</TableCell>
            <TableCell>{tag.slug}</TableCell>

            <TableCell>
              {new Date(tag.createdAt).toDateString()}
            </TableCell>

            <TableCell>
              {new Date(tag.updatedAt).toDateString()}
            </TableCell>

            <TableCell>
              <Button
                variant="outline"
                className="cursor-pointer px-4 font-semibold"
                asChild
              >
                <Link href={`/dashboard/blog-tags/${tag.id}/edit`}>
                  Edit
                </Link>
              </Button>
            </TableCell>

            <TableCell>
              <ConfirmDialog
                trigger={
                  <Button
                    variant="destructive"
                    className="cursor-pointer px-4 font-semibold"
                  >
                    Delete
                  </Button>
                }
                cancelText="Cancel"
                cancelVariant="outline"
                confirmVariant="destructive"
                confirmText="Delete"
                title="Are you sure to delete this tag?"
                onConfirm={() => deleteTag(tag.id)}
              />
            </TableCell>
          </TableRow>
        ))}

        {tags.length === 0 && (
          <TableRow>
            <TableCell
              colSpan={7}
              className="text-center text-muted-foreground py-6"
            >
              No tags found.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default BlogTagsTable;