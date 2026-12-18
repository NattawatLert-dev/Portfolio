import { ABOUT_STATS } from '@/config/content'

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="shell about-grid">
        <div>
          <span className="section-index">[ 03 — A LITTLE ABOUT ME ]</span>
          <h2>Part engineer.<br />Part <em>imagineer.</em></h2>
        </div>
        <div className="about-copy">
          <p className="about-lead">I’m a developer who cares about both sides of the screen.</p>
          <p>
            I enjoy connecting thoughtful design with solid engineering — building experiences that feel effortless on the surface and are carefully crafted underneath. From expressive interfaces to dependable APIs, I love making the pieces work beautifully together.
          </p>
          <div className="about-stats">
            {ABOUT_STATS.map(({ value, label }) => <div key={label}><b>{value}</b><span>{label}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  )
}
