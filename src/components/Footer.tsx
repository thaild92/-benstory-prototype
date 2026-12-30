import Link from "next/link";
import Logo from "./Logo";
import { copy, type Locale } from "@/lib/i18n";
export default function Footer({locale}: {locale:Locale}) {
  return <footer className="bg-navy text-white">
    <div className="wrap py-12 md:py-16 grid gap-9 md:grid-cols-[1.1fr_1fr_auto]">
      <div><Logo locale={locale} light/><p className="mt-4 max-w-[20rem] text-sm leading-7 text-white/70">{copy.footerDesc[locale]}</p></div>
      <div className="text-sm leading-7 text-white/75"><p className="text-white font-semibold mb-2">BENSTORY</p>{copy.address[locale]}<br/>{copy.hours[locale]}</div>
      <nav aria-label="Footer" className="flex flex-col gap-3 text-sm text-white/80">
        <Link className="hover:text-white" href={'/'+locale+'/portfolios'}>{copy.navPortfolio[locale]}</Link>
        <Link className="hover:text-white" href={'/'+locale+'/about#contact'}>{copy.contact[locale]}</Link>
        <Link className="hover:text-white" href={'/'+locale+'/privacy'}>{copy.privacy[locale]}</Link>
      </nav>
    </div>
    <div className="border-t border-white/15"><div className="wrap py-5 text-xs text-white/65 flex flex-wrap justify-between gap-2"><span>© {new Date().getFullYear()} BENSTORY.</span><span>{copy.prototypeLabel[locale]}</span></div></div>
  </footer>;
}
