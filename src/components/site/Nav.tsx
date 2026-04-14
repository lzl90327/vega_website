"use client";

import { useEffect, useState } from "react";
import { Menu, Sparkles } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "./Button";

const SCROLL_ELEVATE_PX = 40;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);
  const login = site.nav.login;

  useEffect(() => {
    const onScroll = () => {
      setElevated(window.scrollY >= SCROLL_ELEVATE_PX);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shell =
    "fixed top-0 right-0 left-0 z-50 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300 ease-out";

  const surface = elevated
    ? "border-b border-white/5 bg-[#111316]/85 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl"
    : "border-b border-transparent bg-transparent shadow-none backdrop-blur-none";

  return (
    <header className={`${shell} ${surface}`}>
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6"
        aria-label="主导航"
      >
        <a
          href="#top"
          className="flex items-center gap-2 text-white"
          onClick={() => setOpen(false)}
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5"
            aria-hidden
          />
          <Sparkles className="h-5 w-5 text-[#00F0FF]" aria-hidden />
          <span className="text-lg font-bold tracking-wider">{site.brand.name}</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {site.nav.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-slate-400 transition-colors hover:text-slate-100"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {login.mode === "displayOnly" ? (
            <Button variant="navGhost" type="button" displayOnly>
              {login.label}
            </Button>
          ) : null}
          <Button
            variant="primary"
            className="rounded-full px-5 py-2 text-sm"
            displayOnly
          >
            {site.nav.navCtaLabel}
          </Button>
        </div>

        <button
          type="button"
          className="text-slate-400 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">打开菜单</span>
          <Menu className="h-6 w-6" aria-hidden />
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="flex flex-col gap-4 border-b border-white/5 bg-[#1A1C20] p-4 md:hidden"
        >
          {site.nav.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block text-sm font-medium text-slate-300"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          {login.mode === "displayOnly" ? (
            <Button
              variant="navGhost"
              type="button"
              className="justify-start"
              displayOnly
            >
              {login.label}
            </Button>
          ) : null}
          <Button variant="primary" className="w-full rounded-full" displayOnly>
            {site.nav.navCtaLabel}
          </Button>
        </div>
      ) : null}
    </header>
  );
}
