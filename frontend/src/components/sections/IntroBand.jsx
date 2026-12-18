import { Sparkles } from 'lucide-react'

export default function IntroBand() {
  return (
    <section className="intro-band">
      <div className="shell intro-inner">
        <span className="section-index">[ 01 — THE MINDSET ]</span>
        <p>Curiosity is the <span>interface.</span><br />Code is how I bring it to life.</p>
        <div className="intro-mark"><Sparkles size={22} /></div>
      </div>
    </section>
  )
}
