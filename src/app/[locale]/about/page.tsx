import { notFound } from "next/navigation";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import { ArrowUpRight, MapPin, Clock, Mail, Target, Compass, ShieldCheck, Handshake, Sprout } from "lucide-react";
import { copy, history, isLocale, mapUrl, values } from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/seo";
import SectionTitle from "@/components/SectionTitle";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props) {
  const {locale}=await params; if(!isLocale(locale)) return {};
  return pageMetadata(locale,"/about",copy.navAbout[locale],copy.companyDesc[locale]);
}
export default async function About({params}:Props) {
  const {locale}=await params; if(!isLocale(locale)) notFound();
  const valueIcons = [ShieldCheck,Handshake,Sprout];
  const organization = {
    "@context": "https://schema.org", "@type": "Organization", name: "BENSTORY",
    url: new URL("/" + locale + "/about", siteUrl).href,
    description: copy.companyDesc[locale], foundingDate: "2018-10-10",
    address: { "@type": "PostalAddress", streetAddress: "7F, AuViet Building, 1 Le Duc Tho Street", addressLocality: "Hanoi", addressCountry: "VN" },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization).replace(/</g,"\\u003c")}}/>
    <section className="relative overflow-hidden bg-[#f8f7fb] py-16 md:py-24">
      <div className="wrap relative">
        <p className="eyebrow mb-4">{copy.navAbout[locale]}</p><h1 className="heading">{copy.aboutHeadline[locale]}</h1>
        <p className="lead mt-4">{copy.aboutDesc[locale]}</p>
      </div>
    </section>
    <section className="section-pad"><div className="wrap">
      <div className="grid gap-12 lg:grid-cols-2 items-center">
        <div><SectionTitle title={copy.companyOverview[locale]}/><p className="lead">{copy.whoDesc[locale]}</p><p className="lead mt-4">{copy.companyDesc[locale]}</p>
          <dl className="mt-9 grid sm:grid-cols-3 gap-5 border-t border-line pt-6">
            {[[copy.founded[locale],"10.10.2018"],[copy.headcount[locale],"45"],[copy.rep[locale],locale==="ko"?"이영조":"Lee Young-Jo"]].map(([a,b])=><div key={a}><dt className="text-xs font-semibold text-muted mb-2">{a}</dt><dd className="text-lg font-bold text-violet-dark">{b}</dd></div>)}
          </dl>
        </div>
        <div className="overflow-hidden rounded-2xl bg-lavender">
          <MediaPlaceholder label={copy.officeMedia[locale]} className="aspect-[3/2]"/>
          <p className="px-4 py-3 text-sm text-muted">{copy.studioCaption[locale]}</p>
        </div>
      </div>
    </div></section>
    <section className="section-pad bg-[#f8f7fb]"><div className="wrap grid gap-5 md:grid-cols-2">
      {[{title:copy.mission[locale],desc:copy.missionDesc[locale],Icon:Target,bg:"bg-violet-dark text-white"},{title:copy.vision[locale],desc:copy.visionDesc[locale],Icon:Compass,bg:"bg-sky text-navy"}].map(({title,desc,Icon,bg})=><article key={title} className={`rounded-2xl p-8 md:p-10 ${bg}`}><Icon size={31} strokeWidth={1.6}/><h2 className="mt-6 text-3xl font-semibold">{title}</h2><p className="mt-5 leading-8 text-[1rem]">{desc}</p></article>)}
    </div></section>
    <section className="section-pad"><div className="wrap">
      <SectionTitle title={copy.values[locale]}/>
      <div className="grid gap-5 md:grid-cols-3">{values.map((value,i)=>{const Icon=valueIcons[i];return <article key={i} className="border border-line rounded-xl p-7"><Icon className="text-violet-dark mb-6" size={29}/><h3 className="text-xl font-semibold">{value.title[locale]}</h3><p className="lead mt-3 !text-base">{value.desc[locale]}</p></article>;})}</div>
    </div></section>
    <section className="section-pad bg-navy text-white"><div className="wrap grid gap-10 md:grid-cols-[.7fr_1fr]">
      <h2 className="heading">{copy.history[locale]}</h2>
      <ol className="border-l border-white/25 pl-8 space-y-8">{history.map(h=><li key={h.year} className="relative"><div className="absolute top-2 -left-[39px] size-3 rounded-full bg-pink ring-4 ring-navy"/><p className="text-2xl font-semibold text-[#d0bfff]">{h.year}</p><p className="mt-2 leading-7 text-white/85">{h.desc[locale]}</p></li>)}</ol>
    </div></section>
    <section id="contact" className="section-pad"><div className="wrap">
      <SectionTitle title={copy.location[locale]}/>
      <div className="grid lg:grid-cols-[1fr_.9fr] gap-8">
        <div className="border border-line rounded-xl p-7 md:p-9 space-y-7">
          {[[MapPin,"BENSTORY",copy.address[locale]],[Clock,copy.officeHours[locale],copy.hours[locale]],[Mail,copy.email[locale],copy.pending[locale]]].map(([Icon,label,value])=>{const ContactIcon=Icon as typeof MapPin;return <div key={String(label)} className="flex gap-4"><div className="shrink-0 bg-lavender p-3 rounded-lg h-fit"><ContactIcon size={22} className="text-violet-dark"/></div><div><h3 className="font-semibold">{String(label)}</h3><p className="leading-7 text-muted mt-1">{String(value)}</p></div></div>;})}
        </div>
        <div className="overflow-hidden rounded-xl border border-line">
          <MediaPlaceholder label={copy.mapMedia[locale]} className="aspect-[2.8]"/>
          <div className="px-6 py-5 flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-lg font-semibold">Hanoi, Vietnam</h3>
            <a href={mapUrl} className="btn-primary" target="_blank" rel="noopener noreferrer">{copy.maps[locale]}<ArrowUpRight size={17}/></a>
          </div>
        </div>
      </div>
    </div></section>
  </>;
}
