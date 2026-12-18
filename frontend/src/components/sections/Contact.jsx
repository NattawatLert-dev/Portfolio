import { ArrowUpRight, Send } from 'lucide-react'
import { SITE } from '@/config/content'
import { useContactForm } from '@/hooks/useContactForm'

function Field({ label, multiline, ...props }) {
  const Control = multiline ? 'textarea' : 'input'
  return <label>{label}<Control required {...props} /></label>
}

export default function Contact() {
  const { status, submit } = useContactForm()

  return (
    <section className="contact-section" id="contact">
      <div className="shell contact-grid">
        <div>
          <span className="section-index">[ 05 — START A CONVERSATION ]</span>
          <h2>Have a good<br /><em>idea?</em></h2>
          <p>Let's make something people remember.</p>
          <a className="email-link" href={`mailto:${SITE.email}`}>{SITE.email} <ArrowUpRight size={16} /></a>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <Field label="YOUR NAME" name="name" placeholder="What should I call you?" />
          <Field label="EMAIL ADDRESS" name="email" type="email" placeholder="you@example.com" />
          <Field label="WHAT'S ON YOUR MIND?" name="message" multiline rows={4} placeholder="Tell me about your idea..." />
          <button className="button button-primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE'} <Send size={16} />
          </button>
          {status === 'sent' && <p className="form-success" role="status">Thanks! Your message has been received.</p>}
          {status === 'error' && <p className="form-error" role="alert">Message could not be sent. Please email me directly for now.</p>}
        </form>
      </div>
    </section>
  )
}
