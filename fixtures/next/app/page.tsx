import { Button } from "starzn-ui";
import { Probe } from "./Probe";
export default function Page() {
  return (
    <>
      <Button data-testid="server-import">Imported by a Server Component</Button>
      <Probe />
    </>
  );
}
