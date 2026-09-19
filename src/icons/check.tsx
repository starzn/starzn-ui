import { IconBase, type IconProps } from "./icon-base.js";

export function CheckIcon(props: IconProps) {
  return (
    <IconBase {...props} name="check">
      <path className="starzn-icon-motion" pathLength="1" d="m5 12 4.5 4.5L19 7" />
    </IconBase>
  );
}
