"use client";

import Image from "next/image";
import { User, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/common/confirm-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import TeamForm from "./team-form";
import { useDeleteTeamMember } from "../services/useMutation";
import type { NewTeamMemberFormValues } from "../types/schema";

type TeamCardProps = {
  id: string;
  firstName: string;
  lastName: string;
  position: string;
  email: string;
  phoneNumber: string;
  gender: "MALE" | "FEMALE";
  imageUrl?: string | null;
};

export default function TeamCard({
  id,
  firstName,
  lastName,
  position,
  email,
  phoneNumber,
  gender,
  imageUrl,
}: TeamCardProps) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { mutate: deleteTeamMember, isPending: isDeleting } =
    useDeleteTeamMember();

  const initialData: NewTeamMemberFormValues = {
    firstName,
    lastName,
    email,
    phoneNumber,
    position,
    gender,
    imageUrl: imageUrl ?? "",
  };

  return (
    <div
      className="flex flex-col items-center bg-surface rounded-3xl shadow-card px-6 py-8"
      style={{ backgroundImage: "url(/Pattern-bg.svg)" }}
    >
      <div className="rounded-full overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            width={110}
            height={110}
            alt={`${firstName} ${lastName}`}
            className="size-[110px] object-cover"
          />
        ) : (
          <User className="size-[110px] bg-soft p-4" />
        )}
      </div>

      <div className="flex flex-col items-center mt-6 text-center">
        <span className="font-bold">
          {firstName} {lastName}
        </span>
        <span className="font-semibold text-sm text-dashboard-text/50 my-2">
          {position}
        </span>
      </div>

      <span className="text-dashboard-text/50 text-sm break-all text-center">
        {email}
      </span>

      <div className="flex items-center gap-2 mt-5">
        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogTrigger asChild>
            <Button type="button" variant="outline" size="sm">
              <Pencil />
              Edit
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Team Member</DialogTitle>
              <DialogDescription>
                Update this team member's information.
              </DialogDescription>
            </DialogHeader>
            <TeamForm
              memberId={id}
              initialData={initialData}
              onSuccess={() => setIsEditOpen(false)}
            />
          </DialogContent>
        </Dialog>

        <ConfirmDialog
          title="Delete team member?"
          description={`Are you sure you want to delete ${firstName} ${lastName}? This action cannot be undone.`}
          trigger={
            <Button
              type="button"
              variant="destructive"
              size="sm"
              disabled={isDeleting}
            >
              <Trash2 />
              Delete
            </Button>
          }
          cancelText="Cancel"
          confirmText={isDeleting ? "Deleting..." : "Delete"}
          confirmVariant="destructive"
          onConfirm={() => deleteTeamMember(id)}
        />
      </div>
    </div>
  );
}
