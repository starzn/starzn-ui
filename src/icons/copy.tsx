import { IconBase, type IconProps } from "./icon-base.js";

export function CopyIcon(props: IconProps) {
  return (
    <IconBase {...props} name="copy">
      <path d="M8 16H5.5A1.5 1.5 0 0 1 4 14.5v-9A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5V8" />
      <g className="starzn-icon-motion">
        <rect x="8" y="8" width="12" height="12" rx="2" />
      </g>
    </IconBase>
  );
}
