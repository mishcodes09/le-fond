import { PhoneMockup } from "@/components/ui/PhoneMockup";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { projects } from "@/lib/projects";

export function ProjectCards() {
  return <div className="project-grid">{projects.map(project => <article className="project-card" key={project.slug}>
    <Link href={`/work/${project.slug}`} className="project-preview" aria-label={`View ${project.name} project`}>
      <PhoneMockup src={project.mobileImage} alt={project.mobileImageAlt} />
    </Link>
    <div className="project-card-copy"><p className="project-category">{project.category}</p><h3><Link href={`/work/${project.slug}`}>{project.name}</Link></h3><p>{project.summary}</p><Link className="text-link" href={`/work/${project.slug}`}>Explore the project <Icon name="arrowUpRight" /></Link></div>
  </article>)}</div>;
}
