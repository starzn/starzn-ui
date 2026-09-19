import { IconBase, type IconProps } from "./icon-base.js";

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <IconBase {...props} name="arrow-up-right">
      <g className="starzn-icon-motion">
        <path d="M6.5 17.5 17.5 6.5M7 6.5h10.5V17" />
      </g>
    </IconBase>
  );
}
