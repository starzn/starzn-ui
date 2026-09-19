import { IconBase, type IconProps } from "./icon-base.js";

export function DownloadIcon(props: IconProps) {
  return (
    <IconBase {...props} name="download">
      <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
      <g className="starzn-icon-motion">
        <path d="M12 3v12m-4-4 4 4 4-4" />
      </g>
    </IconBase>
  );
}
