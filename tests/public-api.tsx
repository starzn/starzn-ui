import { createRef } from "react";
import { Button, Input, Label } from "starzn-ui";
import { CopyIcon } from "starzn-ui/icons";

const buttonRef = createRef<HTMLButtonElement>();
const inputRef = createRef<HTMLInputElement>();
const linkRef = createRef<HTMLAnchorElement>();

export const nativeButton = (
  <Button ref={buttonRef} loading type="submit">
    Save
  </Button>
);
export const input = <Input ref={inputRef} type="email" autoComplete="email" aria-invalid />;
export const label = <Label htmlFor="email">Email</Label>;
export const link = (
  <Button asChild ref={linkRef}>
    <a href="/docs">Documentation</a>
  </Button>
);

export const invalidLoadingLink = (
  // @ts-expect-error Loading belongs to native buttons, not polymorphic links.
  <Button asChild loading>
    <a href="/docs">Documentation</a>
  </Button>
);
export const invalidDisabledLink = (
  // @ts-expect-error The child owns its disabled semantics in asChild mode.
  <Button asChild disabled>
    <a href="/docs">Documentation</a>
  </Button>
);
// @ts-expect-error Reject misspelled visual variants in the public API.
export const invalidVariant = <Button variant="primray">Save</Button>;

// The icon subpath preserves SVG props and DOM refs.
export function IconTypeProbe() {
  return (
    <CopyIcon
      ref={createRef<SVGSVGElement>()}
      size="1.25em"
      label="Copy"
      animate={false}
      strokeWidth={2}
    />
  );
}
// @ts-expect-error Animation is a boolean override, not a named motion variant.
const invalidAnimation = <CopyIcon animate="bounce" />;
// @ts-expect-error Icon geometry is owned by the library.
const invalidGeometry = <CopyIcon>replacement</CopyIcon>;
// @ts-expect-error Continuous spin belongs to LoaderIcon only.
const invalidSpin = <CopyIcon spin />;
void invalidAnimation;
void invalidGeometry;
void invalidSpin;
