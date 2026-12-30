import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { copy, isLocale, l } from "@/lib/i18n";
import { categoryLabel, getProject, projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import ProjectCard, { ProjectArt } from "@/components/ProjectCard";
import ContactCTA from "@/components/ContactCTA";
type Props={params:Promise<{locale:string;slug:string}>};
export function generateStaticParams() {return projects.map(p=>({slug:p.slug}));}
export const dynamicParams = false;
export async function generateMetadata({params}:Props) {
  const {locale,slug}=await params; const project=getProject(slug);
  if(!isLocale(locale)||!project) return {};
  return pageMetadata(locale,"/portfolios/"+slug,project.title[locale],project.description[locale]);
}
const stages=[
  l("Review the manuscript and visual requirements.", "Xem xét bản thảo và yêu cầu hình ảnh.", "원고와 시각 자료 요구사항 검토."),
  l("Develop the concept and layout structure.", "Phát triển ý tưởng và cấu trúc bố cục.", "콘셉트와 레이아웃 구조 개발."),
  l("Refine design, prepare files and check production quality.", "Tinh chỉnh thiết kế, chuẩn bị tệp và kiểm tra chất lượng.", "디자인 보완, 제작 파일 준비 및 품질 점검."),
];
export default async function ProjectDetail({params}:Props) {
  const {locale,slug}=await params;const project=getProject(slug);if(!isLocale(locale)||!project) notFound();
  const related=projects.filter(p=>p.slug!==slug&&p.categories.some(c=>project.categories.includes(c))).slice(0,3);
  return <>
    <section className="section-pad"><div className="wrap">
      <Link href={'/'+locale+'/portfolios'} className="inline-flex items-center gap-2 text-sm font-semibold text-violet-dark hover:underline mb-9"><ArrowLeft size={17}/>{copy.back[locale]}</Link>
      <div className="grid items-center gap-10 lg:grid-cols-[.95fr_1fr]">
        <div>
          <p className="eyebrow mb-4">{project.categories.map(c=>categoryLabel(c,locale)).join(" · ")}</p>
          <h1 className="heading">{project.title[locale]}</h1>
          <p className="lead mt-5">{project.description[locale]}</p>
          {project.isSample && <p className="mt-5 p-3 rounded-md text-sm bg-lavender text-violet-dark">{copy.sampleNotice[locale]}</p>}
          <dl className="grid gap-4 mt-8 border-t border-line pt-6 text-sm">
            {[[copy.client[locale],project.client[locale]],[copy.year[locale],project.year==="—"?copy.pending[locale]:project.year],[copy.category[locale],project.categories.map(c=>categoryLabel(c,locale)).join(" · ")]].map(([label,value])=><div className="flex justify-between gap-6" key={label}><dt className="text-muted">{label}</dt><dd className="text-right font-semibold">{value}</dd></div>)}
          </dl>
        </div><div className="rounded-2xl overflow-hidden"><ProjectArt project={project} locale={locale}/></div>
      </div>
    </div></section>
    <section className="section-pad bg-[#f8f7fb]"><div className="wrap">
      <h2 className="heading mb-7">{copy.process[locale]}</h2><div className="grid gap-4 sm:grid-cols-3">{stages.map((stage,i)=><article key={i} className="p-6 rounded-xl border border-line bg-white"><span className="inline-block text-violet-dark font-semibold mb-4">0{i+1}</span><p className="leading-7">{stage[locale]}</p></article>)}</div>
    </div></section>
    <section className="section-pad"><div className="wrap">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-9"><h2 className="heading">{copy.related[locale]}</h2><Link href={'/'+locale+'/portfolios'} className="btn-outline">{copy.allProjects[locale]}<ArrowUpRight size={17}/></Link></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{related.map(p=><ProjectCard key={p.slug} project={p} locale={locale}/>)}</div>
    </div></section>
    <ContactCTA locale={locale}/>
  </>;
}
