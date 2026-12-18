import Brand from '@/components/ui/Brand'
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons'
import { SITE } from '@/config/content'

const SOCIALS = [
  { label: 'GitHub', href: SITE.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: SITE.linkedin, Icon: LinkedinIcon },
]

export default function Footer() {
  return (
    <footer className="shell footer">
      <Brand />
      <span>DESIGNED WITH CURIOSITY. BUILT WITH CODE.</span>
      <div className="socials">
        {SOCIALS.map(({ label, href, Icon }) => (
          <a key={label} href={href} aria-label={label}><Icon /></a>
        ))}
      </div>
      <span>© {new Date().getFullYear()} — ALL SYSTEMS NOMINAL</span>
    </footer>
  )
}
