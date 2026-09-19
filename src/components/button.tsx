"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type * as React from "react";
import { cn } from "../lib/cn.js";

const buttonStyles = cva(
  "starzn-control starzn-focus starzn:inline-flex starzn:shrink-0 starzn:items-center starzn:justify-center starzn:gap-2 starzn:whitespace-nowrap starzn:rounded-md starzn:border starzn:border-solid starzn:border-transparent starzn:text-sm starzn:font-medium starzn:leading-5 starzn:transition-colors starzn:duration-150 starzn:disabled:cursor-not-allowed starzn:disabled:opacity-50 starzn:[&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "starzn:bg-primary starzn:text-primary-foreground starzn:hover:bg-primary-hover",
        secondary: "starzn:bg-muted starzn:text-foreground starzn:hover:bg-hover",
        outline:
          "starzn:border-border starzn:bg-surface starzn:text-foreground starzn:hover:bg-muted",
        ghost: "starzn:bg-transparent starzn:text-foreground starzn:hover:bg-muted",
        destructive: "starzn:bg-danger starzn:text-danger-foreground starzn:hover:bg-danger-hover",
        link: "starzn:bg-transparent starzn:text-primary starzn:underline-offset-4 starzn:hover:underline",
      },
      size: {
        sm: "starzn:h-8 starzn:px-3",
        md: "starzn:h-10 starzn:px-4",
        lg: "starzn:h-11 starzn:px-5",
        icon: "starzn:size-10 starzn:p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type SharedProps = VariantProps<typeof buttonStyles> & { className?: string };
type NativeButtonProps = SharedProps &
  React.ComponentPropsWithRef<"button"> & { asChild?: false; loading?: boolean };
type ChildButtonProps = SharedProps &
  Omit<React.ComponentPropsWithRef<typeof Slot.Root>, "children"> & {
    asChild: true;
    children: React.ReactElement;
    loading?: never;
    disabled?: never;
  };

export type ButtonProps = NativeButtonProps | ChildButtonProps;

export function Button(props: ButtonProps) {
  if (props.asChild) {
    const { asChild: _asChild, variant, size, className, ...childProps } = props;
    return (
      <Slot.Root
        {...childProps}
        data-slot="starzn-button"
        className={cn(buttonStyles({ variant, size }), className)}
      />
    );
  }

  const {
    asChild: _asChild,
    variant,
    size,
    className,
    loading = false,
    disabled,
    type = "button",
    children,
    ...nativeProps
  } = props;

  return (
    <button
      {...nativeProps}
      data-slot="starzn-button"
      className={cn(buttonStyles({ variant, size }), className)}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || nativeProps["aria-busy"]}
      data-loading={loading || undefined}
    >
      {loading && (
        <svg
          className="starzn-spinner"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            opacity="0.25"
          />
          <path
            d="M12 3a9 9 0 0 1 9 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
