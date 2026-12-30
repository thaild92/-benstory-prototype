import { notFound } from "next/navigation";
import Link from "next/link";
import { copy, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props) {
  const {locale}=await params; if(!isLocale(locale)) return {};
  return {...pageMetadata(locale,"/privacy",copy.privacyTitle[locale],copy.privacyDraft[locale]), robots:{index:false,follow:false}};
}
export default async function Privacy({params}:Props) {
  const {locale}=await params; if(!isLocale(locale)) notFound();
  return <section className="section-pad min-h-[55vh]"><div className="wrap max-w-3xl">
    <h1 className="heading">{copy.privacyTitle[locale]}</h1>
    <p className="mt-6 rounded-lg bg-lavender px-5 py-4 font-semibold text-violet-dark">{copy.privacyDraft[locale]}</p>
    <p className="lead mt-6">{copy.privacyBody[locale]}</p>
    <Link href={'/'+locale+'/about#contact'} className="btn-primary mt-8">{copy.contact[locale]}</Link>
  </div></section>;
}
