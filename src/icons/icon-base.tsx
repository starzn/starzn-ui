import type { ComponentPropsWithRef, ReactNode } from "react";

export type IconProps = Omit<
  ComponentPropsWithRef<"svg">,
  "children" | "dangerouslySetInnerHTML"
> & {
  /** Width and height, unless independently overridden. */
  size?: number | string;
  /** Omit for interaction, true to play once, false to disable. */
  animate?: boolean;
  /** Accessible name for a meaningful standalone icon. Omit for decoration. */
  label?: string;
};

export function IconBase({
  size = 24,
  animate,
  label,
  name,
  className,
  children,
  ...props
}: IconProps & { name: string; children: ReactNode }) {
  const accessibleLabel = label ?? props["aria-label"];
  const named = Boolean(accessibleLabel || props["aria-labelledby"]);
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...props}
      width={props.width ?? size}
      height={props.height ?? size}
      className={["starzn-icon", className].filter(Boolean).join(" ")}
      data-slot="starzn-icon"
      data-icon={name}
      data-animation={animate === undefined ? "auto" : animate ? "on" : "off"}
      aria-label={accessibleLabel}
      aria-hidden={props["aria-hidden"] ?? (named ? undefined : true)}
      role={props.role ?? (named ? "img" : undefined)}
    >
      {children}
    </svg>
  );
}
