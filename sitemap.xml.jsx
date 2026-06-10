import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Layout from '../../components/Layout'
import SeoHead from '../../components/SeoHead'
import { PageHero, ContactStrip, FaqBlock } from '../../components/ui'

const PROCESS = [
  { n: '01', title: 'Design Consultation', desc: 'Full consultation at our Fishers showroom. We map your space, learn your vision, and begin sourcing.' },
  { n: '02', title: 'Design Presentation', desc: 'We present your custom design with 3D renders, material samples, and a fixed-price contract.' },
  { n: '03', title: 'Contract & Timeline', desc: 'You approve the design. We lock the price and the timeline. No changes after this point unless you request them.' },
  { n: '04', title: 'Installation', desc: 'Our W2 craftsmen install everything. You get daily progress updates. Most custom kitchens complete in 3–6 weeks.' },
  { n: '05', title: 'Digital Suite Delivery', desc: 'Full digital package delivered: photos, 3D model, warranty vault, and your future-phase roadmap.' },
]

const FAQS = [
  { q: 'How is custom different from curated?', a: 'Curated gives you 3 pre-designed options — faster decisions, faster install. Custom gives you complete material and layout freedom with our design team guiding you.' },
  { q: 'What does the fixed-price contract mean?', a: 'Once you approve the design and sign the contract, the price is locked. No change orders unless you request scope changes.' },
  { q: 'How long does a custom kitchen take?', a: 'From contract signing: most custom kitchens are complete in 3–6 weeks depending on cabinet lead times.' },
  { q: 'Can I bring my own materials?', a: 'Yes. We can work with owner-provided cabinets, tile, or countertops. Your concierge will spec the scope accordingly.' },
]

export default function CustomKitchens() {
  return (
    <>
      <SeoHead
        title="Custom Kitchen Remodels — Carmel & Fishers IN"
        description="Fully custom kitchen remodels in Hamilton County, Indiana. Complete material and layout freedom, showroom design consultation, fixed-price contract, W2 craftsmen. Serving Carmel, Fishers, Westfield, Noblesville."
        canonical="https://www.urbaneupgrade.com/remodels/custom-kitchens"
      />
      <Layout>
        <PageHero
          eyebrow="Remodels — Custom Kitchens"
          title="Your kitchen. Your vision. Our fixed price."
          subtitle="Full design freedom with a fixed-price contract. Complete material and layout customization with W2 craftsmen and concierge project management."
        />

        <nav className="max-w-7xl mx-auto px-6 lg:px-10 pt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/remodels" className="hover:text-foreground transition-colors">Remodels</Link>
          <span>/</span>
          <span className="text-foreground">Custom Kitchens</span>
        </nav>

        <section className="py-16 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-3 block">The Bespoke Archive</span>
              <h2 className="font-display text-3xl lg:text-4xl text-foreground mb-6">Complete freedom. Fixed price.</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">For homeowners who have a vision and want it executed precisely. Full design consultation in our Fishers showroom, every material and finish chosen by you, and a fixed-price contract locked before we touch a single wall.</p>
              <p className="text-muted-foreground leading-relaxed">This is the path for the kitchen that belongs uniquely to your home — not a template, not a package. The Bespoke Archive.</p>
            </div>
            <img src="https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=900&q=80" alt="Custom kitchen remodel with bespoke cabinetry and designer finishes" className="w-full aspect-[4/3] object-cover border border-border" loading="lazy" />
          </div>
        </section>

        <section className="py-16 border-b border-border bg-secondary/30" aria-label="Custom kitchen process">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-12">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-3 block">The Process</span>
              <h2 className="font-display text-3xl text-foreground">From vision to installation.</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {PROCESS.map((step) => (
                <div key={step.n} className="border border-border bg-card p-6">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-primary mb-3 block">{step.n}</span>
                  <h3 className="font-display text-lg text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqBlock faqs={FAQS} />
        <ContactStrip title="Ready to design your custom kitchen?" sub="Book a showroom consultation in Fishers, IN. Fixed pricing from day one." />
      </Layout>
    </>
  )
}
