"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { site } from "@/config/site";
import { homeCopy } from "@/content/copy";
import { navigation } from "@/content/nav";
import { ButtonLink } from "@/components/ui/Button";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { call, creator, signIn } = homeCopy.cta;

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-paper">
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} home`} className="font-display text-[1.625rem] font-extrabold tracking-[-0.03em]">
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-small font-medium transition-colors duration-150 hover:text-accent">
              {item.label}
            </Link>
          ))}
          <span aria-hidden="true" className="h-5 w-px bg-line" />
          <a href={signIn.href} className="text-small font-semibold transition-colors duration-150 hover:text-accent">
            {signIn.label}
          </a>
          <ButtonLink href={creator.href} variant="outline" size="compact" className="-mr-3.5">
            {creator.label}
          </ButtonLink>
          <ButtonLink href={call.href} size="compact">
            {call.label}
          </ButtonLink>
        </nav>
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2.5 grid size-11 place-items-center xl:hidden"
        >
          {open ? <X size={24} /> : <List size={24} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="shell absolute inset-x-0 top-full border-b border-line bg-paper pb-6 max-h-[calc(100dvh-4.5rem)] overflow-y-auto xl:hidden">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center border-b border-line font-medium">
              {item.label}
            </Link>
          ))}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <ButtonLink href={call.href}>{call.label}</ButtonLink>
            <ButtonLink href={creator.href} variant="outline">
              {creator.label}
            </ButtonLink>
            <ButtonLink href={signIn.href} variant="outline">
              {signIn.label}
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
