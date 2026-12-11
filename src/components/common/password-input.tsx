"use client";
import React, { useState } from "react";
import { Input } from "../ui/input";
import { Eye, EyeOff } from "lucide-react";

type PasswordInputProps = React.ComponentProps<typeof Input>;

const PasswordInput = ({ className, ...props }: PasswordInputProps) => {
  const [show, setShow] = useState<boolean>(false);

  const togglePasswordHandler = () => {
    setShow((prev) => !prev);
  };

  return (
    <div className="relative">
      <Input
        {...props}
        className={` ${className}`}
        type={show ? "text" : "password"}
      />

      <button
        type="button"
        aria-label={show ? "Hide password" : "Show password"}
        aria-pressed={show}
        aria-controls={props.id}
        disabled={props.disabled}
        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
        onClick={togglePasswordHandler}
      >
        {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
      </button>
    </div>
  );
};

export default PasswordInput;
