import type { ReactNode } from "react";
import "starzn-ui/styles.css";
import "./host.css";

export const metadata = { title: "Next package consumer" };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
