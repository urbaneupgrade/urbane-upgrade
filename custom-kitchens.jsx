import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react'
import Layout from '../components/Layout'
import SeoHead from '../components/SeoHead'
import { ContactStrip } from '../components/ui'

const AREAS = ['Carmel', 'Fishers', 'Westfield', 'Noblesville', 'Zionsville']

const LINKS = [
  { label: 'Quick Win Bundles', href: '/bundles' },
  { label: 'Curated Kitchens', href: '/remodels/curated-kitchens' },
  { label: 'Curated Bathrooms', href: '/remodels/curated-bathrooms' },
  { label: 'Custom Kitchens', href: '/remodels/custom-kitchens' },
  { label: 'Custom Bathrooms', href: '/remodels/custom-bathrooms' },
  { label: 'Window Treatments', href: '/bundles/window-treatments' },
  { label: 'Digital Tools', href: '/digital-tools' },
]

const INFO = [
  { icon: Phone, label: 'Phone', value: '317-996-1088', href: 'tel:3179961088' },
  { icon: Mail, label: 'Email', value: 'office@urbaneupgrade.com', href: 'mailto:office@urbaneupgrade.com' },
  { icon: MapPin, label: 'Showroom', value: '12792 Ford Dr, Fishers, IN 46038', href: 'https://maps.google.com/?q=12792+Ford+Dr+Fishers+IN+46038' },
  { icon: Clock, label: 'Hours', value: 'Mon–Fri 8am–6pm · Sat 8am–3pm · Sun Closed', href: null },
]

const CONTACT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact Urbane Upgrade",
  "url": "https://www.urbaneupgrade.com/contact",
  "mainEntity": {
    "@type": "HomeAndConstructionBusiness",
    "name": "Urbane Upgrade",
    "telephone": "+13179961088",
    "email": "office@urbaneupgrade.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "12792 Ford Dr",
      "addressLocality": "Fishers",
      "addressRegion": "IN",
      "postalCode": "46038",
      "addressCountry": "US"
    }
  }
}

export default function Contact() {
  return (
    <>
      <SeoHead
        title="Contact Us — Showroom in Fishers, IN"
        description="Contact Urbane Upgrade at 317-996-1088 or visit our showroom at 12792 Ford Dr, Fishers IN 46038. Same-day callbacks. Serving Carmel, Fishers, Westfield, Noblesville, and Zionsville."
        canonical="https://www.urbaneupgrade.com/contact"
      />
      {/* Extra contact-specific schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_SCHEMA) }} />

      <Layout>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-secondary/30 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-4 block">Get in Touch</span>
            <h1 className="font-display text-4xl lg:text-6xl text-foreground leading-tight mb-4">
              Same-day callback.<br />No runaround.
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              Tell us about your project and we'll call you back same day. Prefer not to call? Use our digital tools — no pressure, no salespeople.
            </p>
          </div>
        </section>

        {/* NAP contact info — critical for local SEO */}
        <section className="py-16 border-b border-border" aria-label="Contact information">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {INFO.map((item, i) => (
                <div key={i} className="border border-border p-6">
                  <div className="w-10 h-10 border border-primary/30 flex items-center justify-center mb-4">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      className="text-sm text-foreground hover:text-primary transition-colors">{item.value}</a>
                  ) : (
                    <p className="text-sm text-foreground">{item.value}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Service Areas */}
            <div className="border border-border p-8 mb-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-4 block">Service Areas</span>
              <div className="flex flex-wrap gap-3">
                {AREAS.map((area) => (
                  <span key={area} className="font-mono text-[11px] uppercase tracking-widest border border-border px-4 py-2 text-foreground">{area}</span>
                ))}
                <span className="font-mono text-[11px] uppercase tracking-widest border border-border px-4 py-2 text-muted-foreground">& Greater Hamilton County</span>
              </div>
            </div>

            {/* Google Maps embed */}
            <div className="border border-border overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3049.1234!2d-86.0121!3d39.9564!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s12792+Ford+Dr%2C+Fishers%2C+IN+46038!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Urbane Upgrade Showroom — 12792 Ford Dr, Fishers, IN 46038"
              />
            </div>
          </div>
        </section>

        {/* Quick links */}
        <section className="py-16 border-b border-border bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-6 block">Quick Links</span>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {LINKS.map((link) => (
                <Link key={link.href} href={link.href}
                  className="flex items-center justify-between border border-border px-5 py-3 text-sm text-foreground hover:border-primary/40 hover:bg-card transition-colors group">
                  {link.label}
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Digital tools */}
        <section className="py-16 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-3 block">Prefer Not to Call?</span>
            <h2 className="font-display text-3xl text-foreground mb-4">Try our digital tools first.</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">Get a real price range in under 60 seconds. Visualize your space. Find your contractor type. No calls, no pressure.</p>
            <Link href="/digital-tools" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-primary/90 transition-colors">
              Explore Digital Tools <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <ContactStrip title="Tell us about your project." sub="We promise a same-day callback. Licensed, insured, and based in Fishers, IN." />
      </Layout>
    </>
  )
}
