"use client";

import { Dialog as DialogPrimitive } from "radix-ui";
import type * as React from "react";
import { cn } from "../lib/cn.js";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogPortal = DialogPrimitive.Portal;

export type DialogContentProps = React.ComponentPropsWithRef<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean;
  closeLabel?: string;
  overlayClassName?: string;
  container?: React.ComponentProps<typeof DialogPrimitive.Portal>["container"];
};

export function DialogOverlay({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      {...props}
      data-slot="starzn-dialog-overlay"
      className={cn(
        "starzn-dialog-overlay starzn:fixed starzn:inset-0 starzn:z-50 starzn:bg-black/45",
        className,
      )}
    />
  );
}

export function DialogContent({
  className,
  children,
  showCloseButton = true,
  closeLabel = "关闭",
  overlayClassName,
  container,
  ...props
}: DialogContentProps) {
  return (
    <DialogPrimitive.Portal container={container}>
      <DialogOverlay className={overlayClassName} />
      <DialogPrimitive.Content
        {...props}
        data-slot="starzn-dialog-content"
        className={cn(
          "starzn-dialog-content starzn:fixed starzn:top-1/2 starzn:left-1/2 starzn:z-50 starzn:grid starzn:max-h-[calc(100dvh-3rem)] starzn:w-[calc(100%-2rem)] starzn:max-w-md starzn:-translate-x-1/2 starzn:-translate-y-1/2 starzn:gap-6 starzn:overflow-y-auto starzn:rounded-xl starzn:bg-surface starzn:p-6 starzn:text-foreground",
          className,
        )}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            className="starzn-control starzn-focus starzn:absolute starzn:top-3 starzn:right-3 starzn:inline-flex starzn:size-8 starzn:items-center starzn:justify-center starzn:rounded-md starzn:bg-transparent starzn:text-muted-foreground starzn:hover:bg-muted starzn:hover:text-foreground"
            aria-label={closeLabel}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogHeader({ className, ...props }: React.ComponentPropsWithRef<"div">) {
  return (
    <div
      {...props}
      data-slot="starzn-dialog-header"
      className={cn("starzn:grid starzn:gap-2 starzn:pr-6", className)}
    />
  );
}

export function DialogFooter({ className, ...props }: React.ComponentPropsWithRef<"div">) {
  return (
    <div
      {...props}
      data-slot="starzn-dialog-footer"
      className={cn(
        "starzn:flex starzn:flex-wrap starzn:items-center starzn:justify-end starzn:gap-2",
        className,
      )}
    />
  );
}

export function DialogTitle({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      {...props}
      data-slot="starzn-dialog-title"
      className={cn(
        "starzn:m-0 starzn:text-lg starzn:font-semibold starzn:leading-7 starzn:tracking-tight",
        className,
      )}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      {...props}
      data-slot="starzn-dialog-description"
      className={cn(
        "starzn:m-0 starzn:text-sm starzn:leading-6 starzn:text-muted-foreground",
        className,
      )}
    />
  );
}
