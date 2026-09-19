import { IconBase, type IconProps } from "./icon-base.js";

export function SearchIcon(props: IconProps) {
  return (
    <IconBase {...props} name="search">
      <g className="starzn-icon-motion">
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.2 15.2 5 5" />
      </g>
    </IconBase>
  );
}
