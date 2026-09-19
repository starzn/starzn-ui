"use client";

import { Label as LabelPrimitive } from "radix-ui";
import type * as React from "react";
import { cn } from "../lib/cn.js";

export type LabelProps = React.ComponentPropsWithRef<typeof LabelPrimitive.Root>;

export function Label({ className, ...props }: LabelProps) {
  return (
    <LabelPrimitive.Root
      {...props}
      data-slot="starzn-label"
      className={cn(
        "starzn:block starzn:text-sm starzn:font-medium starzn:leading-5 starzn:text-foreground",
        className,
      )}
    />
  );
}
