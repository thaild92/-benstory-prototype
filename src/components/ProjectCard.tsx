import Link from "next/link";
import MediaPlaceholder from "./MediaPlaceholder";
import { ArrowUpRight } from "lucide-react";
import { copy, type Locale } from "@/lib/i18n";
import { categoryLabel, type Project } from "@/lib/projects";

export function ProjectArt({project,locale}: {project:Project;locale:Locale}) {
  return <MediaPlaceholder src={project.image} label={copy.projectMedia[locale]} alt={copy.projectMedia[locale] + " — " + project.title[locale]} sizes="(max-width:639px) 92vw, (max-width:1023px) 45vw, 30vw" className="aspect-square"/>;
}
export default function ProjectCard({project,locale}: {project:Project;locale:Locale}) {
  return <Link href={'/'+locale+'/portfolios/'+project.slug} className="group block rounded-xl focus-visible:outline-offset-4">
    <div className="overflow-hidden rounded-lg relative bg-lavender">
      <div className="transition-transform duration-500 group-hover:scale-105"><ProjectArt project={project} locale={locale}/></div>
      {project.isSample && <span className="absolute bottom-3 left-3 rounded-md bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-navy shadow-sm">{copy.sample[locale]}</span>}
      <span className="absolute right-3 bottom-3 rounded-full grid place-items-center size-10 bg-white text-violet-dark shadow-sm transition-colors group-hover:bg-violet-dark group-hover:text-white"><ArrowUpRight size={19}/></span>
    </div>
    <div className="pt-4 pb-2">
      <p className="text-xs font-semibold text-violet-dark uppercase tracking-wide">{project.categories.map(c=>categoryLabel(c,locale)).join(" · ")}</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight group-hover:text-violet-dark transition-colors">{project.title[locale]}</h3>
      <p className="mt-1 text-sm text-muted">{project.client[locale]} · {copy.year[locale]}: {project.year==="—"?copy.pending[locale]:project.year}</p>
    </div>
  </Link>;
}
