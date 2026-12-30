import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { copy, type Locale } from "@/lib/i18n";
export default function ContactCTA({locale}: {locale:Locale}) {
  return <section className="bg-lavender py-14 md:py-20">
    <div className="wrap flex flex-col md:flex-row md:items-center md:justify-between gap-8">
      <div className="max-w-[720px]"><h2 className="heading">{copy.contactHeadline[locale]}</h2><p className="lead mt-4">{copy.contactDesc[locale]}</p></div>
      <Link href={'/'+locale+'/about#contact'} className="btn-primary self-start md:self-auto shrink-0">{copy.contact[locale]} <ArrowUpRight size={18}/></Link>
    </div>
  </section>;
}
