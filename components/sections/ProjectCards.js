import { PhoneMockup } from "@/components/ui/PhoneMockup";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ProjectStack } from "./ProjectStack";
import { projects } from "@/lib/projects";

export function ProjectCards({ conceptsOnly = false }) {
  const shown = conceptsOnly ? projects.filter(project => project.concept) : projects;
  return <ProjectStack>{shown.map((project, index) => <article className="project-card" key={project.slug} style={{ "--project-stack-top": `${24 + index * 24}px`, "--project-stack-order": index + 1 }}>
    <Link href={`/work/${project.slug}`} className="project-preview" aria-label={`View ${project.name} project`}>
      <PhoneMockup src={project.mobileImage} alt={project.mobileImageAlt} />
    </Link>
    <div className="project-card-copy"><p className="project-category">{project.category}</p><h3><Link href={`/work/${project.slug}`}>{project.name}</Link></h3><p>{project.summary}</p><Link className="text-link" href={`/work/${project.slug}`}>Explore the project <Icon name="arrowUpRight" /></Link></div>
  </article>)}</ProjectStack>;
}
