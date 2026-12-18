import SectionHeading from '@/components/ui/SectionHeading'
import ProjectCard from '@/components/work/ProjectCard'

export default function Work({ projects }) {
  return (
    <section className="section shell" id="work">
      <SectionHeading index="[ 02 — SELECTED WORK ]" title={<>Ideas into<br /><em>interfaces.</em></>}>
        A few explorations in product thinking, engineering, and visual storytelling.
      </SectionHeading>
      <div className="project-grid">
        {projects.map((project, i) => (
          <ProjectCard key={project.id ?? i} project={project} index={i} total={projects.length} />
        ))}
      </div>
    </section>
  )
}
