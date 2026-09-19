import { createRoot } from "react-dom/client";
import "starzn-ui/styles.css";
import "./host.css";
import { Probe } from "./Probe";

const root = document.getElementById("root");
if (!root) throw new Error("Missing root");
createRoot(root).render(<Probe />);
