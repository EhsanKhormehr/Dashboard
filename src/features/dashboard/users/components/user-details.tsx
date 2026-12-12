import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CalendarDays,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  Ticket,
  Wallet,
} from "lucide-react";
import type { DashboardUserDetails } from "../types/types";
import UserManagementActions from "./user-management-actions";

type UserDetailsProps = {
  user: DashboardUserDetails;
  currentAdminId: string;
};

const formatDate = (date: Date) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const UserDetails = ({ user, currentAdminId }: UserDetailsProps) => {
  const fullName =
    [user.firstName, user.lastName].filter(Boolean).join(" ") || user.userName;

  const stats = [
    { label: "Total Orders", value: user._count.orders, icon: ShoppingBag },
    { label: "Support Tickets", value: user._count.tickets, icon: Ticket },
    { label: "Saved Addresses", value: user._count.addresses, icon: MapPin },
    {
      label: "Total Spent",
      value: `$${user.totalSpent.toLocaleString("en-US")}`,
      icon: Wallet,
    },
  ];

  return (
    <div className="mt-6 space-y-6">
      <Card className="shadow-card">
        <CardContent className="flex flex-col gap-5 p-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold">{fullName}</h2>
              <Badge variant={user.isBanned ? "destructive" : "secondary"}>
                {user.isBanned ? "Banned" : "Active"}
              </Badge>
              <Badge variant={user.role === "ADMIN" ? "default" : "outline"}>
                {user.role}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">@{user.userName}</p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-5">
              <span className="flex items-center gap-2">
                <Mail className="size-4" /> {user.email}
              </span>
              <span className="flex items-center gap-2">
                <Phone className="size-4" /> {user.phoneNumber || "No phone number"}
              </span>
              <span className="flex items-center gap-2">
                <CalendarDays className="size-4" /> Joined {formatDate(user.createdAt)}
              </span>
            </div>
            {user.isBanned && (
              <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm">
                <p className="font-semibold text-destructive">
                  Account suspended
                </p>
                <p className="mt-1 text-muted-foreground">
                  Reason: {user.banReason || "No reason provided"}
                </p>
                {user.bannedAt && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Banned on {formatDate(user.bannedAt)}
                  </p>
                )}
              </div>
            )}
          </div>
          <div className="w-full lg:max-w-[430px]">
            <UserManagementActions
              userId={user.id}
              role={user.role}
              isBanned={user.isBanned}
              isSelf={user.id === currentAdminId}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="shadow-card">
              <CardContent className="flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="mt-2 text-2xl font-bold">
                    {typeof item.value === "number"
                      ? item.value.toLocaleString("en-US")
                      : item.value}
                  </p>
                </div>
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg font-bold">Recent Orders</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                Showing the latest {user.orders.length} of {user._count.orders} orders.
              </p>
            </div>
            {user._count.orders > 0 && (
              <Button asChild size="sm" variant="outline">
                <Link href={`/dashboard/orders?userId=${user.id}`}>View all orders</Link>
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {user.orders.length === 0 ? (
            <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
              This user has not placed any orders yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table className="min-w-[760px]">
                <TableHeader>
                  <TableRow>
                    <TableHead>Order Number</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {user.orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-semibold">{order.orderNumber}</TableCell>
                      <TableCell>{formatDate(order.createdAt)}</TableCell>
                      <TableCell>{order._count.items}</TableCell>
                      <TableCell>${order.totalAmount.toLocaleString("en-US")}</TableCell>
                      <TableCell>
                        <Badge variant={order.paymentStatus === "PAID" ? "secondary" : "outline"}>
                          {order.paymentStatus}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={order.status === "CANCELLED" ? "destructive" : "outline"}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button asChild size="sm" variant="outline">
                          <Link href={`/dashboard/orders/${order.id}`}>View</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg font-bold">Support Tickets</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                Showing the latest {user.tickets.length} of {user._count.tickets} tickets.
              </p>
            </div>
            {user._count.tickets > 0 && (
              <Button asChild size="sm" variant="outline">
                <Link href={`/dashboard/tickets?userId=${user.id}`}>View all tickets</Link>
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {user.tickets.length === 0 ? (
            <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
              This user has not created any support tickets.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table className="min-w-[680px]">
                <TableHeader>
                  <TableRow>
                    <TableHead>Subject</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Messages</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {user.tickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                      <TableCell className="max-w-[260px] truncate font-medium">
                        {ticket.subject}
                      </TableCell>
                      <TableCell>{ticket.category}</TableCell>
                      <TableCell>{ticket._count.messages}</TableCell>
                      <TableCell>{formatDate(ticket.updatedAt)}</TableCell>
                      <TableCell>
                        <Badge variant={ticket.status === "CLOSED" ? "secondary" : "outline"}>
                          {ticket.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button asChild size="sm" variant="outline">
                          <Link href={`/dashboard/tickets/${ticket.id}`}>View</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-lg font-bold">Saved Addresses</CardTitle>
        </CardHeader>
        <CardContent>
          {user.addresses.length === 0 ? (
            <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
              This user has no saved addresses.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {user.addresses.map((address) => (
                <div key={address.id} className="rounded-lg border p-4">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <p className="font-semibold">
                      {address.addressLabel || address.recipientName}
                    </p>
                    {address.isDefault && <Badge>Default</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {address.recipientName} · {address.phoneNumber}
                  </p>
                  <p className="mt-2 text-sm leading-6">
                    {address.province}, {address.city}, {address.street}, {address.buildingNo}
                    {address.unit ? `, Unit ${address.unit}` : ""}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Postal code: {address.postalCode}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UserDetails;
