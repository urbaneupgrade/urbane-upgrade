import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Plus, Minus } from 'lucide-react'

export function PageHero({ eyebrow, title, subtitle, bg = 'bg-secondary/30' }) {
  return (
    <section className={`pt-32 pb-16 ${bg} border-b border-border`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {eyebrow && (
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-4 block">{eyebrow}</span>
        )}
        <h1 className="font-display text-4xl lg:text-6xl text-foreground leading-tight mb-4 max-w-3xl">{title}</h1>
        {subtitle && (
          <p className="text-muted-foreground text-lg lg:text-xl max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  )
}

export function ContactStrip({ title = 'Ready to get started?', sub = 'Same-day callback guaranteed.' }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="py-20 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-4 block">Get in Touch</span>
            <h2 className="font-display text-3xl lg:text-4xl leading-tight mb-3">{title}</h2>
            <p className="text-background/60 mb-8">{sub}</p>
            <div className="space-y-4 text-sm">
              <div><span className="font-mono text-[10px] uppercase tracking-widest text-background/40">Phone</span><p className="mt-1"><a href="tel:3179961088" className="hover:text-primary transition-colors">317-996-1088</a></p></div>
              <div><span className="font-mono text-[10px] uppercase tracking-widest text-background/40">Email</span><p className="mt-1"><a href="mailto:office@urbaneupgrade.com" className="hover:text-primary transition-colors">office@urbaneupgrade.com</a></p></div>
              <div><span className="font-mono text-[10px] uppercase tracking-widest text-background/40">Showroom</span><p className="mt-1">12792 Ford Dr, Fishers, IN 46038</p></div>
              <div><span className="font-mono text-[10px] uppercase tracking-widest text-background/40">Hours</span><p className="mt-1">Mon–Fri 8am–6pm · Sat 8am–3pm</p></div>
            </div>
          </div>
          <div>
            {sent ? (
              <div className="border border-primary/30 p-8 text-center">
                <p className="font-display text-2xl mb-2">We got it.</p>
                <p className="text-background/60">We'll call you back same day. Thank you.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-widest text-background/50 block mb-1">Name</label>
                    <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                      className="w-full bg-background/10 border border-background/20 px-4 py-3 text-sm text-background placeholder-background/30 focus:outline-none focus:border-primary"
                      placeholder="Full Name" />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-widest text-background/50 block mb-1">Phone</label>
                    <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                      className="w-full bg-background/10 border border-background/20 px-4 py-3 text-sm text-background placeholder-background/30 focus:outline-none focus:border-primary"
                      placeholder="(317) 000-0000" />
                  </div>
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-background/50 block mb-1">Email</label>
                  <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                    className="w-full bg-background/10 border border-background/20 px-4 py-3 text-sm text-background placeholder-background/30 focus:outline-none focus:border-primary"
                    placeholder="you@email.com" />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-background/50 block mb-1">Message</label>
                  <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} rows={4}
                    className="w-full bg-background/10 border border-background/20 px-4 py-3 text-sm text-background placeholder-background/30 focus:outline-none focus:border-primary resize-none"
                    placeholder="Tell us about your project..." />
                </div>
                <button type="submit" className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-primary/90 transition-colors">
                  Send Message <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export function FaqBlock({ faqs }) {
  const [open, setOpen] = useState(null)
  return (
    <section className="py-20 border-t border-border">
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-4 block">Common Questions</span>
        <h2 className="font-display text-3xl text-foreground mb-10">Answered honestly.</h2>
        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-border">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left flex items-start justify-between gap-4 py-5"
              >
                <span className="text-foreground font-medium pr-4">{faq.q}</span>
                {open === i ? <Minus className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /> : <Plus className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />}
              </button>
              {open === i && (
                <div className="pb-5 text-muted-foreground text-sm leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
