"use client";

import { useState, type MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Ban, ShieldCheck, ShieldOff } from "lucide-react";
import {
  useUpdateUserBanStatus,
  useUpdateUserRole,
} from "../services/useMutation";
import type { UpdateUserRoleInput } from "../types/schema";

type UserManagementActionsProps = {
  userId: string;
  role: UpdateUserRoleInput["role"];
  isBanned: boolean;
  isSelf: boolean;
};

const UserManagementActions = ({
  userId,
  role,
  isBanned,
  isSelf,
}: UserManagementActionsProps) => {
  const [banDialogOpen, setBanDialogOpen] = useState(false);
  const [banReason, setBanReason] = useState("");
  const roleMutation = useUpdateUserRole();
  const banMutation = useUpdateUserBanStatus();

  const isAdminAccount = role === "ADMIN";
  const canBan = !isSelf && (!isAdminAccount || isBanned);

  const handleBan = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    banMutation.mutate(
      {
        userId,
        isBanned: true,
        reason: banReason,
      },
      {
        onSuccess: () => {
          setBanDialogOpen(false);
          setBanReason("");
        },
      },
    );
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="w-full space-y-2 sm:max-w-[220px]">
        <Label htmlFor="user-role">Account role</Label>
        <Select
          value={role}
          disabled={isSelf || roleMutation.isPending}
          onValueChange={(value) =>
            roleMutation.mutate({ userId, role: value as UpdateUserRoleInput["role"] })
          }
        >
          <SelectTrigger id="user-role" className="w-full">
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="USER">User</SelectItem>
            <SelectItem value="ADMIN">Admin</SelectItem>
          </SelectContent>
        </Select>
        {isSelf && (
          <p className="text-xs text-muted-foreground">
            You cannot change your own role.
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {isBanned ? (
          <Button
            type="button"
            variant="outline"
            disabled={!canBan || banMutation.isPending}
            onClick={() => banMutation.mutate({ userId, isBanned: false })}
          >
            <ShieldCheck className="mr-2 size-4" />
            {banMutation.isPending ? "Updating..." : "Unban User"}
          </Button>
        ) : (
          <Button
            type="button"
            variant="destructive"
            disabled={!canBan || banMutation.isPending}
            onClick={() => setBanDialogOpen(true)}
          >
            <Ban className="mr-2 size-4" />
            Ban User
          </Button>
        )}
        {isAdminAccount && (
          <p className="text-xs text-muted-foreground">
            Administrator accounts cannot be banned.
          </p>
        )}
      </div>

      <AlertDialog open={banDialogOpen} onOpenChange={setBanDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <ShieldOff className="size-5 text-destructive" />
              Ban this user?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This user will be signed out immediately and will not be able to log in until unbanned.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-2">
            <Label htmlFor="ban-reason">Reason (optional)</Label>
            <Textarea
              id="ban-reason"
              value={banReason}
              onChange={(event) => setBanReason(event.target.value)}
              placeholder="Enter a reason for this ban..."
              maxLength={500}
              rows={3}
            />
            <p className="text-right text-xs text-muted-foreground">
              {banReason.length}/500
            </p>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={banMutation.isPending}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={banMutation.isPending}
              onClick={handleBan}
            >
              {banMutation.isPending ? "Banning..." : "Confirm Ban"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UserManagementActions;
