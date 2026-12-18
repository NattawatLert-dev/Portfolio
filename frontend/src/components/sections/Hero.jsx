import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import ErrorBoundary from '@/components/ui/ErrorBoundary'
import { ORB_LABELS } from '@/config/content'
import { revealOnLoad } from '@/lib/motion'

// Three.js ก้อนใหญ่ที่สุดของเว็บ → โหลดแยก chunk ไม่บล็อกการแสดงข้อความ/ปุ่มของ Hero
const Orb = lazy(() => import('@/components/Orb'))

export default function Hero() {
  return (
    <section className="hero shell" id="top">
      <div className="hero-topline">
        <span><i className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</span>
        <span>THAILAND · GMT+7</span>
      </div>

      <div className="hero-main">
        <div className="hero-copy">
          <motion.p className="eyebrow" {...revealOnLoad}>CREATIVE DEVELOPER / FULL-STACK ENGINEER</motion.p>
          <motion.h1 {...revealOnLoad}>I build digital<br /><em>worlds.</em></motion.h1>
          <motion.p className="hero-description" {...revealOnLoad}>
            Not just websites. I design immersive experiences, engineer powerful systems, and turn ambitious ideas into digital reality.
          </motion.p>
          <motion.div className="hero-actions" {...revealOnLoad}>
            <a className="button button-primary" href="#work">EXPLORE MY WORK <ArrowDownRight size={17} /></a>
            <a className="text-link" href="#contact">LET'S CONNECT <ArrowUpRight size={16} /></a>
          </motion.div>
        </div>

        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2 }}>
          <div className="orb-halo halo-one" /><div className="orb-halo halo-two" />
          <ErrorBoundary>
            <Suspense fallback={null}><Orb /></Suspense>
          </ErrorBoundary>
          {ORB_LABELS.map(({ position, title, value }) => (
            <div key={position} className={`orb-label label-${position}`}><span>{title}</span><b>{value}</b></div>
          ))}
          <div className="visual-cross cross-a">+</div><div className="visual-cross cross-b">+</div>
        </motion.div>
      </div>

      <div className="hero-bottom">
        <span>SCROLL TO DISCOVER <ArrowDownRight size={14} /></span>
        <span>BUILDING THE UNEXPECTED — ONE LINE AT A TIME</span>
      </div>
    </section>
  )
}
