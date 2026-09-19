"use client";

import { useEffect, useRef, useState } from "react";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "starzn-ui";

export function Probe() {
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);
  const [clicks, setClicks] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => setHydrated(true), []);
  return (
    <main>
      <h1>Packaged component consumer</h1>
      <h2 data-testid="untouched-heading">Native heading keeps its defaults</h2>
      <p data-testid="hydration">{hydrated ? "Hydrated" : "Server rendered"}</p>
      <Label htmlFor="consumer-input">Consumer input</Label>
      <Input
        id="consumer-input"
        ref={inputRef}
        className="px-8 bg-fuchsia-200"
        defaultValue="Installed from tarball"
      />
      <div data-testid="style-reference" className="px-8 bg-fuchsia-200">
        Consumer utility reference
      </div>
      <Button
        onClick={() => {
          setClicks(clicks + 1);
          inputRef.current?.focus();
        }}
      >
        Focus input
      </Button>
      <output aria-label="click count">{clicks}</output>
      <Button asChild>
        <a href="#destination">Native anchor</a>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>Open controlled dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Packaged dialog</DialogTitle>
          <DialogDescription>Portalled and interactive after hydration.</DialogDescription>
          <DialogClose asChild>
            <Button>Close dialog</Button>
          </DialogClose>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open uncontrolled dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Uncontrolled dialog</DialogTitle>
          <DialogDescription>Radix owns the state.</DialogDescription>
        </DialogContent>
      </Dialog>
      <div id="destination">Anchor destination</div>
    </main>
  );
}
