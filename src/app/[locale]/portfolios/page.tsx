import { notFound } from "next/navigation";
import { copy, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import PortfolioGrid from "@/components/PortfolioGrid";
import ContactCTA from "@/components/ContactCTA";
import { BookOpen, PenTool } from "lucide-react";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props) {
  const {locale}=await params; if(!isLocale(locale)) return {};
  return pageMetadata(locale,"/portfolios",copy.navPortfolio[locale],copy.portfolioDesc[locale]);
}
export default async function Portfolios({params}:Props) {
  const {locale}=await params; if(!isLocale(locale)) notFound();
  return <>
    <section className="bg-[#f8f7fb] py-16 md:py-24"><div className="wrap">
      <p className="eyebrow mb-4">{copy.navPortfolio[locale]}</p>
      <h1 className="heading max-w-4xl">{copy.portfolioIntro[locale]}</h1>
      <p className="lead mt-5 max-w-2xl">{copy.portfolioDesc[locale]}</p>
    </div></section>
    <section className="section-pad"><div className="wrap"><PortfolioGrid locale={locale}/></div></section>
    <section className="bg-navy text-white py-16 md:py-20"><div className="wrap grid gap-9 md:grid-cols-[1.2fr_1fr_1fr] items-center">
      <div><h2 className="text-3xl font-semibold tracking-tight">{copy.stats[locale]}</h2><p className="text-white/75 leading-7 text-sm mt-4">{copy.statsDesc[locale]}</p></div>
      {[{label:copy.illustrations[locale],Icon:PenTool},{label:copy.books[locale],Icon:BookOpen}].map(({label,Icon})=><div key={label} className="rounded-xl border border-white/20 p-6"><Icon className="mb-5 text-pink" size={27}/><div className="text-4xl font-semibold">—</div><p className="mt-3 font-semibold">{label}</p><p className="text-sm text-white/65 mt-1">{copy.pending[locale]}</p></div>)}
    </div></section>
    <ContactCTA locale={locale}/>
  </>;
}
