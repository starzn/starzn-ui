import { IconBase, type IconProps } from "./icon-base.js";

export function MoonIcon(props: IconProps) {
  return (
    <IconBase {...props} name="moon">
      <g className="starzn-icon-motion">
        <path d="M19.8 14.5A8.3 8.3 0 0 1 9.5 4.2a8.3 8.3 0 1 0 10.3 10.3Z" />
      </g>
    </IconBase>
  );
}
