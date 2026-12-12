"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm, Controller } from "react-hook-form";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginFormDefaultValues,
  LoginFormValues,
  loginSchema,
} from "../types/schema";
import ErrorMessage from "@/components/common/error-message";
import { useLogin } from "../services/useMutation";

export default function LoginForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: loginFormDefaultValues,
  });

  const { mutate, isPending, error, isError } = useLogin();

  const loginFormHandler = (data: LoginFormValues) => {
    mutate(data);
  };

  return (
    <form className="w-full" onSubmit={handleSubmit(loginFormHandler)}>
      <FieldSet>
        <FieldGroup className="my-8">
          <Field className="my-2.5">
            <FieldLabel htmlFor="email">Email address</FieldLabel>
            <Controller
              control={control}
              name="email"
              render={({ field }) => (
                <Input
                  id="email" type="email" autoComplete="email"
                  placeholder="example@gmail.com"
                  className="py-6 bg-background"
                  {...field}
                />
              )}
            />
            {errors.email && <ErrorMessage text={errors.email.message} />}
          </Field>
          <Field className="my-2.5">
            <div className="flex items-center justify-between ">
              <FieldLabel htmlFor="password">Password</FieldLabel>
            </div>
            <Controller
              control={control}
              name="password"
              render={({ field }) => (
                <Input
                  id="password" type="password" autoComplete="current-password"
                  placeholder="******"
                  className="py-6 bg-background"
                  {...field}
                />
              )}
            />
            {errors.password && <ErrorMessage text={errors.password.message} />}
          </Field>
        </FieldGroup>
        <FieldGroup>
          {isError && (
            <ErrorMessage
              text={error instanceof Error ? error.message : "Unable to sign in."}
            />
          )}
          <Field>
            <div className="flex justify-center flex-col items-center">
              <Button
                type="submit"
                disabled={isPending}
                className="font-bold text-xl py-7 w-4/5 cursor-pointer"
              >
                {isPending ? "Signing in..." : "Sign In"}
              </Button>
              <div className="mt-4">
                <span className="text-dashboard-text/65 font-semibold">
                  Don’t have an account?
                </span>
                <Link
                  href={"/signup"}
                  className="underline text-primary font-bold"
                >
                  {" "}
                  Create Account{" "}
                </Link>
              </div>
            </div>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
