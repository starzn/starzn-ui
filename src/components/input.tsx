"use client";

import type * as React from "react";
import { cn } from "../lib/cn.js";

export type InputProps = React.ComponentPropsWithRef<"input">;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      {...props}
      data-slot="starzn-input"
      className={cn(
        "starzn-control starzn-focus starzn:block starzn:h-10 starzn:w-full starzn:min-w-0 starzn:rounded-md starzn:border starzn:border-solid starzn:border-border starzn:bg-surface starzn:px-3 starzn:py-2 starzn:text-sm starzn:leading-5 starzn:text-foreground starzn:transition-colors starzn:duration-150 starzn:placeholder:text-muted-foreground starzn:disabled:cursor-not-allowed starzn:disabled:bg-muted starzn:disabled:opacity-60 starzn:aria-invalid:border-danger",
        className,
      )}
    />
  );
}
