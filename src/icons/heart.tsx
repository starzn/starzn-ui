import { IconBase, type IconProps } from "./icon-base.js";

export function HeartIcon(props: IconProps) {
  return (
    <IconBase {...props} name="heart">
      <g className="starzn-icon-motion">
        <path d="M12 20S3.5 14.5 3.5 8.8A4.8 4.8 0 0 1 12 5.9a4.8 4.8 0 0 1 8.5 2.9C20.5 14.5 12 20 12 20Z" />
      </g>
    </IconBase>
  );
}
