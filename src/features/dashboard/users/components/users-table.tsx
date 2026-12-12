import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye } from "lucide-react";
import Link from "next/link";
import type { DashboardUser } from "../types/types";

type UsersTableProps = {
  users: DashboardUser[];
};

const UsersTable = ({ users }: UsersTableProps) => {
  if (users.length === 0) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        No users found.
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[950px]">
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Orders</TableHead>
            <TableHead>Tickets</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => {
            const fullName =
              [user.firstName, user.lastName].filter(Boolean).join(" ") ||
              user.userName;

            return (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="min-w-[140px]">
                    <p className="font-semibold">{fullName}</p>
                    <p className="text-xs text-muted-foreground">@{user.userName}</p>
                  </div>
                </TableCell>
                <TableCell className="max-w-[220px] truncate">{user.email}</TableCell>
                <TableCell>{user.phoneNumber || "—"}</TableCell>
                <TableCell>
                  <Badge variant={user.role === "ADMIN" ? "default" : "outline"}>
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={user.isBanned ? "destructive" : "secondary"}>
                    {user.isBanned ? "Banned" : "Active"}
                  </Badge>
                </TableCell>
                <TableCell>{user._count.orders}</TableCell>
                <TableCell>{user._count.tickets}</TableCell>
                <TableCell>
                  {new Date(user.createdAt).toLocaleDateString("en-US")}
                </TableCell>
                <TableCell>
                  <Button asChild size="sm" variant="outline">
                    <Link href={`/dashboard/users/${user.id}`}>
                      <Eye className="mr-1 size-4" />
                      View
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default UsersTable;
