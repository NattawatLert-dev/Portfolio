import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { revealOnScroll } from '@/lib/motion'
import { toList } from '@/lib/format'
import ProjectArt from './ProjectArt'

export default function ProjectCard({ project, index, total }) {
  const { title, category, description, liveUrl, techStack } = project
  return (
    <motion.article className="project-card" {...revealOnScroll}>
      <ProjectArt index={index} total={total} />
      <div className="project-meta"><span>{category}</span><span>2025 — 2026</span></div>
      <div className="project-title-row">
        <h3>{title}</h3>
        <a href={liveUrl || '#contact'} aria-label={`Open ${title}`}><ArrowUpRight /></a>
      </div>
      <p className="project-description">{description}</p>
      <div className="tech-tags">{toList(techStack).map((tag) => <span key={tag}>{tag}</span>)}</div>
    </motion.article>
  )
}
