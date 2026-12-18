import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import { pad2 } from '@/lib/format'

export default function Stack({ skills }) {
  return (
    <section className="section shell stack-section" id="stack">
      <SectionHeading index="[ 04 — MY TOOLKIT ]" title={<>Built with<br /><em>purpose.</em></>}>
        Tools are only as good as what you make with them. These are the building blocks I reach for.
      </SectionHeading>
      <div className="skills-grid">
        {skills.map(({ id, name, category }, i) => (
          <div className="skill-item" key={id ?? i}>
            <span className="skill-count">{pad2(i + 1)}</span>
            <div><small>{category}</small><h3>{name}</h3></div>
            <ArrowUpRight size={17} />
          </div>
        ))}
      </div>
    </section>
  )
}
