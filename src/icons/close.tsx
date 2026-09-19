import { IconBase, type IconProps } from "./icon-base.js";

export function CloseIcon(props: IconProps) {
  return (
    <IconBase {...props} name="close">
      <g className="starzn-icon-motion">
        <path d="m6.5 6.5 11 11m0-11-11 11" />
      </g>
    </IconBase>
  );
}
