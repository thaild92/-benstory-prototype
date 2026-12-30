"use client";
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { categories, projects } from "@/lib/projects";
import { copy, type Locale } from "@/lib/i18n";

export default function PortfolioGrid({locale}: {locale:Locale}) {
  const [category,setCategory] = useState<(typeof categories)[number]["id"]>("all");
  const filtered = category==="all" ? projects : projects.filter(p => p.categories.includes(category));
  return <>
    <div className="flex flex-wrap gap-2 border-b border-line pb-5" aria-label={copy.filterLabel[locale]}>
      {categories.map(c=><button key={c.id} type="button" onClick={()=>setCategory(c.id)} aria-pressed={category===c.id}
        className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${category===c.id?"bg-violet-dark text-white border-violet-dark":"border-line text-muted hover:text-violet-dark hover:border-violet"}`}>{c.label[locale]}</button>)}
    </div>
    <p aria-live="polite" className="mt-5 mb-6 text-sm text-muted">{filtered.length} {copy.results[locale]}</p>
    <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(p=><ProjectCard key={p.slug} project={p} locale={locale}/>)}</div>
  </>;
}
