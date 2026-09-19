import { IconBase, type IconProps } from "./icon-base.js";

export function SettingsIcon(props: IconProps) {
  return (
    <IconBase {...props} name="settings">
      <g className="starzn-icon-motion">
        <path
          d="m9.5 3-.5 2-2 .9-1.8-.6-2 3.4L4.6 10v2l-1.4 1.3 2 3.4L7 16.1l2 .9.5 2h4l.5-2 2-.9 1.8.6 2-3.4-1.4-1.3v-2l1.4-1.3-2-3.4-1.8.6-2-.9-.5-2Z"
          transform="translate(.5 1)"
        />
        <circle cx="12" cy="12" r="3" />
      </g>
    </IconBase>
  );
}
