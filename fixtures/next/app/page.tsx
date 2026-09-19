import { Button } from "starzn-ui";
import { SunIcon } from "starzn-ui/icons";
import { Probe } from "./Probe";
export default function Page() {
  return (
    <>
      <Button data-testid="server-import">Imported by a Server Component</Button>
      <SunIcon label="Server icon" />
      <Probe />
    </>
  );
}
