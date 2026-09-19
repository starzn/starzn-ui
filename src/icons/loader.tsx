import { IconBase, type IconProps } from "./icon-base.js";

export type LoaderIconProps = IconProps & { spin?: boolean };

export function LoaderIcon({ spin = false, ...props }: LoaderIconProps) {
  return (
    <IconBase {...props} name="loader" data-spin={spin || undefined}>
      <circle cx="12" cy="12" r="8.5" opacity="0.22" />
      <g className="starzn-icon-motion">
        <path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" />
      </g>
    </IconBase>
  );
}
