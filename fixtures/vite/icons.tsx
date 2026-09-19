import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { CheckIcon, CopyIcon, DownloadIcon, LoaderIcon } from "starzn-ui/icons";
import "starzn-ui/icons.css";

function IconsProbe() {
  const [active, setActive] = useState(false);
  const [node, setNode] = useState("");
  const ref = useRef<SVGSVGElement>(null);
  return (
    <main style={{ color: "#08766b" }}>
      <h1>Standalone icon consumer</h1>
      <button type="button" data-starzn-icon-trigger>
        <CopyIcon size={32} strokeWidth={2} ref={ref} /> Copy
      </button>
      <button type="button" data-starzn-icon-trigger disabled>
        <DownloadIcon /> Disabled
      </button>
      <button
        type="button"
        onClick={() => {
          setActive(!active);
          setNode(ref.current?.tagName ?? "missing");
        }}
      >
        Toggle animation
      </button>
      <output aria-label="Ref element">{node}</output>
      <CheckIcon animate={active} label="Sync complete" />
      <LoaderIcon spin animate={active} label="Loading" />
    </main>
  );
}

const container = document.getElementById("root");
if (container) createRoot(container).render(<IconsProbe />);
