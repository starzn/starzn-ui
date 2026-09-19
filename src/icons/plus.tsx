import { IconBase, type IconProps } from "./icon-base.js";

export function PlusIcon(props: IconProps) {
  return (
    <IconBase {...props} name="plus">
      <g className="starzn-icon-motion">
        <path d="M5 12h14M12 5v14" />
      </g>
    </IconBase>
  );
}
