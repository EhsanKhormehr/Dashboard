"use client";

import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import ControlledInput from "@/components/common/controlled-input";
import { useMeQuery } from "@/features/auth/me/services/useQueries";

import {
  myAccountDefaultValues,
  myAccountSchema,
  type MyAccountFormValues,
} from "../types/schema";
import { useUpdateMyAccount } from "../services/useMutation";

export default function MyAccountForm() {
  const { data: userData, isLoading } = useMeQuery();

  const form = useForm<MyAccountFormValues>({
    resolver: zodResolver(myAccountSchema),
    defaultValues: myAccountDefaultValues,
    mode: "onChange",
  });

  const {
    handleSubmit,
    reset,
    setError,
    watch,
    formState: { isValid },
  } = form;

  const { mutate, isPending } = useUpdateMyAccount();

  const email = watch("email");
  const userName = watch("userName");
  const password = watch("password");
  const hasChanges = Boolean(
    userData?.user &&
      (email.trim().toLowerCase() !== userData.user.email ||
        userName.trim() !== userData.user.userName ||
        password),
  );

  useEffect(() => {
    if (!userData?.user) return;

    reset({
      email: userData.user.email,
      userName: userData.user.userName,
      currentPassword: "",
      password: "",
      confirmPassword: "",
    });
  }, [userData?.user, reset]);

  const myAccountSubmitHandler = (data: MyAccountFormValues) => {
    const emailChanged = data.email !== userData?.user?.email;
    const passwordChanged = Boolean(data.password);

    if ((emailChanged || passwordChanged) && !data.currentPassword) {
      setError("currentPassword", {
        type: "manual",
        message: "Enter your current password to change email or password.",
      });
      return;
    }

    mutate(data, {
      onSuccess: () => {
        reset({
          email: data.email,
          userName: data.userName,
          currentPassword: "",
          password: "",
          confirmPassword: "",
        });
      },
    });
  };

  if (isLoading) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        Loading account information...
      </p>
    );
  }

  if (!userData?.user) {
    return (
      <p className="py-8 text-center text-sm text-destructive">
        Unable to load account information. Please refresh the page.
      </p>
    );
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit(myAccountSubmitHandler)}>
        <FieldSet>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">Personal Information</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Update the name and email address associated with your account.
              </p>
            </div>

            <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ControlledInput<MyAccountFormValues>
                name="email"
                type="email"
                label="Email"
                placeholder="example@gmail.com"
                autoComplete="email"
                disabled={isPending}
              />

              <ControlledInput<MyAccountFormValues>
                name="userName"
                type="text"
                label="Username"
                placeholder="Username"
                autoComplete="username"
                disabled={isPending}
              />
            </FieldGroup>
          </div>

          <div className="border-t pt-6 space-y-4">
            <div>
              <h3 className="font-semibold text-lg">Security</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Leave the new password fields empty if you don't want to change
                your password. Your current password is required when changing
                your email or password.
              </p>
            </div>

            <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ControlledInput<MyAccountFormValues>
                name="currentPassword"
                type="password"
                label="Current Password (required for email/password changes)"
                placeholder="Enter current password"
                autoComplete="current-password"
                disabled={isPending}
              />

              <div className="space-y-2">
                <ControlledInput<MyAccountFormValues>
                  name="password"
                  type="password"
                  label="New Password"
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  disabled={isPending}
                />
                <p className="text-xs text-muted-foreground">
                  Use at least 15 characters. Bcrypt passwords are limited to
                  72 UTF-8 bytes.
                </p>
              </div>

              <ControlledInput<MyAccountFormValues>
                name="confirmPassword"
                type="password"
                label="Confirm New Password"
                placeholder="Confirm new password"
                autoComplete="new-password"
                disabled={isPending}
              />
            </FieldGroup>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              className="cursor-pointer px-6 py-4.5 font-semibold"
              disabled={!hasChanges || !isValid || isPending}
            >
              {isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </FieldSet>
      </form>
    </FormProvider>
  );
}
