import Link from "next/link";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Palette,
  PenTool,
  Tablet,
} from "lucide-react";
import { notFound } from "next/navigation";
import { copy, isLocale, services } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import SectionTitle from "@/components/SectionTitle";
import PortfolioCard from "@/components/ProjectCard";
import ContactCTA from "@/components/ContactCTA";

type Props = { params: Promise<{ locale: string }> };

//function for SEO metadata generation based on locale
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(
    locale,
    "",
    copy.footerDesc[locale],
    copy.heroDesc[locale],
  );
}
export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const icons = [PenTool, Palette, BookOpen, Tablet];
  return (
    <>
      <section className="relative overflow-hidden bg-[#f8f7fb]">
        <div className="absolute -right-20 top-0 size-100 rounded-full bg-lavender/80 blur-3xl pointer-events-none" />
        <div className="wrap relative grid min-h-[540px] items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <p className="eyebrow mb-5">BENSTORY / {copy.footerDesc[locale]}</p>
            <h1 className="font-semibold tracking-[-.06em] leading-[1.08] text-[clamp(2.8rem,6.5vw,5.5rem)] text-balance">
              {copy.heroLine1[locale]}
              <br />
              <span className="text-violet-dark">{copy.heroLine2[locale]}</span>
            </h1>
            <p className="lead max-w-[34rem] mt-6">{copy.heroDesc[locale]}</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link href={"/" + locale + "/portfolios"} className="btn-primary">
                {copy.viewWork[locale]}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -right-4 -bottom-4 w-3/4 h-3/4 rounded-2xl bg-gradient-to-br from-violet via-pink to-blue opacity-55" />
            <div className="relative overflow-hidden rounded-2xl shadow-[0_18px_65px_rgba(36,34,57,.12)] bg-lavender">
              <MediaPlaceholder
                label={copy.heroMedia[locale]}
                className="aspect-[1.2] lg:aspect-[1.08]"
                preload
              />
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-4">{copy.who[locale]}</p>
            <h2 className="heading">{copy.whoHeadline[locale]}</h2>
          </div>
          <div>
            <p className="lead">{copy.whoDesc[locale]}</p>
            <Link
              href={"/" + locale + "/about"}
              className="mt-6 inline-flex items-center gap-2 font-semibold text-violet-dark hover:underline"
            >
              {copy.learnMore[locale]} <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section-pad bg-[#f8f7fb]">
        <div className="wrap">
          <SectionTitle
            title={copy.business[locale]}
            description={copy.businessDesc[locale]}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => {
              const Icon = icons[i];
              const tint = [
                "bg-lavender text-violet-dark",
                "bg-soft-pink text-[#963d72]",
                "bg-sky text-[#2764ad]",
                "bg-lavender text-violet-dark",
              ][i];
              return (
                <article
                  key={service.key}
                  className="bg-white rounded-xl p-6 border border-line"
                >
                  <div
                    className={`size-12 rounded-xl flex items-center justify-center mb-6 ${tint}`}
                  >
                    <Icon size={25} strokeWidth={1.7} />
                  </div>
                  <h3 className="text-[1.1rem] font-semibold">
                    {service.title[locale]}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {service.desc[locale]}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="wrap">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <SectionTitle
              title={copy.featured[locale]}
              description={copy.featuredDesc[locale]}
            />
            <Link href={"/" + locale + "/portfolios"} className="btn-outline">
              {copy.allProjects[locale]} <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid gap-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {projects
              .filter((p) => p.featured)
              .map((p) => (
                <PortfolioCard key={p.slug} project={p} locale={locale} />
              ))}
          </div>
        </div>
      </section>
      <ContactCTA locale={locale} />
    </>
  );
}
