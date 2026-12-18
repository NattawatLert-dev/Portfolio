import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Brand from '@/components/ui/Brand'
import { NAV_LINKS } from '@/config/content'
import { pad2 } from '@/lib/format'

export default function Navbar({ projectCount }) {
  const [open, setOpen] = useState(false)

  return (
    <nav className="nav shell">
      <Brand />
      <div className={`nav-links ${open ? 'open' : ''}`} id="nav-links">
        {NAV_LINKS.map(({ href, label, showCount, arrow }) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label} {showCount && projectCount > 0 && <sup>{pad2(projectCount)}</sup>}
            {arrow && <ArrowUpRight size={14} />}
          </a>
        ))}
      </div>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} aria-controls="nav-links">
        {open ? <X /> : <Menu />}
      </button>
    </nav>
  )
}
