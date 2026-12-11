"use client";
import React from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { ProfileFormValue, profileSchema } from "../types/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import ErrorMessage from "@/components/common/error-message";
import { useUpdateUserInfo } from "../services/useMutation";

type ProfileFormProps = {
  data: ProfileFormValue;
};

const ProfileForm = ({ data }: ProfileFormProps) => {
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<ProfileFormValue>({
    defaultValues: data,
    resolver: zodResolver(profileSchema),
  });

  const { mutate, isPending } = useUpdateUserInfo();

  const profileSubmitHandler = (formData: ProfileFormValue) => {
    mutate(formData);
  };
  return (
    <form onSubmit={handleSubmit(profileSubmitHandler)}>
      <div className="mt-5 flex flex-col justify-center items-center">
        <Avatar className="size-[72px]">
          <AvatarImage src={"/avatar-user.jpg"} alt="avatar"></AvatarImage>
        </Avatar>
        <span className="mt-2 text-xs text-muted-foreground">
          Profile photo is not available yet.
        </span>
      </div>
      <FieldSet className="mt-5">
        <FieldGroup className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <Field>
            <FieldLabel>First Name</FieldLabel>
            <Controller
              control={control}
              name="firstName"
              render={({ field }) => (
                <Input
                  type="text"
                  placeholder="First Name"
                  className="bg-background"
                  {...field}
                />
              )}
            />
            {errors.firstName && (
              <ErrorMessage text={errors.firstName.message} />
            )}
          </Field>
          <Field>
            <FieldLabel>Last Name</FieldLabel>
            <Controller
              control={control}
              name="lastName"
              render={({ field }) => (
                <Input
                  type="text"
                  placeholder="Last Name"
                  className="bg-background"
                  {...field}
                />
              )}
            />
            {errors.lastName && (
              <ErrorMessage text={errors.lastName.message} />
            )}
          </Field>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Controller
              control={control}
              name="email"
              render={({ field }) => (
                <Input
                  type="email"
                  autoComplete="email"
                  placeholder="Email"
                  className="bg-background"
                  {...field}
                />
              )}
            />
            {errors.email && <ErrorMessage text={errors.email.message} />}
          </Field>
          <Field>
            <FieldLabel>Phone Number</FieldLabel>
            <Controller
              control={control}
              name="phoneNumber"
              render={({ field }) => (
                <Input
                  type="tel"
                  autoComplete="tel"
                  placeholder="Phone Number"
                  className="bg-background"
                  {...field}
                />
              )}
            />
            {errors.phoneNumber && (
              <ErrorMessage text={errors.phoneNumber.message} />
            )}
          </Field>
          <Field>
            <FieldLabel>User Name</FieldLabel>
            <Controller
              control={control}
              name="userName"
              render={({ field }) => (
                <Input
                  type="text"
                  autoComplete="username"
                  placeholder="User Name"
                  className="bg-background"
                  {...field}
                />
              )}
            />
            {errors.userName && <ErrorMessage text={errors.userName.message} />}
          </Field>
        </FieldGroup>
        <Field className="my-4" orientation={"horizontal"}>
          <Button className="py-4 w-full sm:w-auto" type="submit" disabled={isPending}>
            {isPending ? "Saving..." : "Save Changes"}
          </Button>
        </Field>
      </FieldSet>
    </form>
  );
};

export default ProfileForm;
