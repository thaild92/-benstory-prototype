"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe2, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { copy, locales, languages, type Locale } from "@/lib/i18n";

export default function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const nav = [
    { path: "", label: copy.navHome[locale] },
    { path: "/portfolios", label: copy.navPortfolio[locale] },
    { path: "/about", label: copy.navAbout[locale] },
  ];
  const hrefFor = (lang: Locale) =>
    "/" + lang + (pathname?.replace(/^\/(en|vi|ko)(?=\/|$)/, "") || "");
  const active = (path: string) =>
    path === ""
      ? pathname === "/" + locale || pathname === "/" + locale + "/"
      : pathname?.startsWith("/" + locale + path);
  const navLinks = (mobile = false) =>
    nav.map((item) => (
      <Link
        key={item.path}
        href={"/" + locale + item.path}
        onClick={() => setOpen(false)}
        aria-current={active(item.path) ? "page" : undefined}
        className={`${mobile ? "block rounded-md px-3 py-3" : "relative px-1 py-3"} text-sm font-semibold transition-colors hover:text-violet-dark ${active(item.path) ? "text-violet-dark" : "text-navy"}`}
      >
        {item.label}
        {!mobile && active(item.path) && (
          <span className="absolute -bottom-2 inset-x-1 h-0.5 rounded-full bg-violet" />
        )}
      </Link>
    ));
  const langLinks = () =>
    locales.map((lang) => (
      <Link
        key={lang}
        lang={lang}
        hrefLang={lang}
        href={hrefFor(lang)}
        aria-label={languages[lang]}
        aria-current={lang === locale ? "true" : undefined}
        onClick={() => setOpen(false)}
        className={`px-2 py-1.5 rounded-md text-[.7rem] font-bold transition-colors ${lang === locale ? "bg-lavender text-violet-dark" : "text-muted hover:bg-lavender/60"}`}
      >
        {lang.toUpperCase()}
      </Link>
    ));
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Logo locale={locale} />
        <nav aria-label="Main" className="hidden lg:flex items-center gap-8">
          {navLinks()}
        </nav>
        <div className="hidden lg:flex items-center gap-4">
          <div
            aria-label={copy.language[locale]}
            className="flex items-center gap-1"
          >
            <Globe2 size={15} className="text-muted" />
            {langLinks()}
          </div>
          <Link
            href={"/" + locale + "/about#contact"}
            className="btn-primary !min-h-10 !px-4 !py-2"
          >
            {copy.contact[locale]}
          </Link>
        </div>
        <button
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? copy.close[locale] : copy.menu[locale]}
          onClick={() => setOpen(!open)}
          className="lg:hidden rounded-md p-2.5 hover:bg-lavender"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      {open && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-line bg-white"
        >
          <nav aria-label="Mobile" className="wrap py-3">
            {navLinks(true)}
            <div className="my-3 flex items-center justify-between border-t border-line pt-4 px-3">
              <span className="text-sm text-muted">
                {copy.language[locale]}
              </span>
              <div className="flex gap-1">{langLinks()}</div>
            </div>
            <Link
              href={"/" + locale + "/about#contact"}
              onClick={() => setOpen(false)}
              className="btn-primary w-full mb-2"
            >
              {copy.contact[locale]}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
