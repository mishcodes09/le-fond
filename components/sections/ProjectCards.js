import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { projects } from "@/lib/projects";

export function ProjectCards() {
  return <div className="project-grid">{projects.map(project => <article className="project-card" key={project.slug}>
    {project.beforeImage ? <BeforeAfter before={project.beforeImage} after={project.image} name={project.name} /> : <Link href={`/work/${project.slug}`} className="project-preview" aria-label={`View ${project.name} project`}>
      <Image src={project.image} alt={project.imageAlt} width={project.imageWidth || 1265} height={project.imageHeight || 712} sizes="(max-width: 700px) 90vw, 760px" />
    </Link>}
    <div className="project-card-copy"><p className="project-category">{project.category}</p><h3><Link href={`/work/${project.slug}`}>{project.name}</Link></h3><p>{project.summary}</p><Link className="text-link" href={`/work/${project.slug}`}>Explore the project <Icon name="arrowUpRight" /></Link></div>
  </article>)}</div>;
}
