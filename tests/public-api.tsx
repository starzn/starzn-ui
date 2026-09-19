import { createRef } from "react";
import { Button, Input, Label } from "starzn-ui";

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
