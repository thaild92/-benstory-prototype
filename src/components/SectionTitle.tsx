export default function SectionTitle({title,description}: {title:string;description?:string}) {
  return <div className="max-w-[800px] mb-9 md:mb-12"><h2 className="heading">{title}</h2>{description&&<p className="lead mt-4">{description}</p>}</div>;
}
