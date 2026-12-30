import Link from "next/link";
import type { Locale } from "@/lib/i18n";
export default function Logo({locale, light=false}: {locale:Locale;light?:boolean}) {
  return <Link href={'/' + locale} className="inline-flex items-center gap-2.5 shrink-0" aria-label="BENSTORY">
    <span aria-hidden="true" className="relative inline-block size-8 shrink-0">
      <span className="absolute left-0 top-0 h-4 w-5 rounded-full bg-violet -rotate-12" />
      <span className="absolute right-0 top-1.5 h-4 w-5 rounded-full bg-pink rotate-35" />
      <span className="absolute bottom-0 left-1 h-4 w-5 rounded-full bg-blue rotate-12" />
    </span>
    <span className={`text-[1.2rem] font-extrabold tracking-[-.075em] ${light?"text-white":"text-navy"}`}>BENSTORY<span className="text-violet">.</span></span>
  </Link>;
}
