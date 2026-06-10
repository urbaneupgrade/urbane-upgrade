import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Layout from '../../components/Layout'
import SeoHead from '../../components/SeoHead'
import { PageHero, ContactStrip, FaqBlock } from '../../components/ui'

const FAQS = [
  { q: 'What brands do you carry for elevated window treatments?', a: 'Hunter Douglas, Graber, Lafayette, Alta, and Draper — all custom-fabricated and professionally installed.' },
  { q: 'Is motorization included?', a: 'Motorization is available on all elevated packages. Hunter Douglas PowerView and Somfy are compatible with Alexa, Google Home, and Control4.' },
  { q: 'How is this different from the bundles?', a: 'The remodel-level window treatment packages are whole-home scoped and include full design consultation, motorization options, and our Warranty Vault.' },
]

export default function WindowTreatmentsRemodel() {
  return (
    <>
      <SeoHead
        title="Window Treatments — Carmel & Fishers IN"
        description="Custom window treatments for Hamilton County, Indiana homes. Hunter Douglas, Graber, and more. Motorized shades, blinds, drapery, shutters. In-home consultation. Serving Carmel, Fishers, Westfield, Noblesville."
        canonical="https://www.urbaneupgrade.com/remodels/window-treatments"
      />
      <Layout>
        <PageHero
          eyebrow="Remodels — Window Treatments"
          title="The room is done. The windows shouldn't tell a different story."
          subtitle="Hunter Douglas, Graber, and premium brands. Custom fabricated, professionally installed. Motorization for every budget."
        />

        <nav className="max-w-7xl mx-auto px-6 lg:px-10 pt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/remodels" className="hover:text-foreground transition-colors">Remodels</Link>
          <span>/</span>
          <span className="text-foreground">Window Treatments</span>
        </nav>

        <section className="py-16 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-3 gap-6">
            {[
              { n: '01', title: 'Blinds & Shades', sub: 'The Foundation', desc: 'Custom-fabricated to your exact window dimensions. Wood blinds, faux wood, cellular shades, roller shades, and banded shades in every light-filtering level from sheer to blackout.' },
              { n: '02', title: 'Soft Treatments & Draperies', sub: 'The Finish', desc: "Where the room comes together. Layering drapery or woven wood over your blinds is the single highest-impact upgrade most Hamilton County homes can make — and it photographs best at resale." },
              { n: '03', title: 'Motorization & Smart Home', sub: 'The Upgrade', desc: 'Hunter Douglas PowerView, Somfy, Alexa, Google Home, and Control4 — mapped to your exact home layout. Add motorization to any treatment at any stage.' },
            ].map((item) => (
              <div key={item.n} className="border border-border p-8">
                <span className="font-mono text-[10px] uppercase tracking-widest text-primary mb-2 block">{item.n}</span>
                <h3 className="font-display text-xl text-foreground mb-1">{item.title}</h3>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">{item.sub}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 border-b border-border bg-secondary/30 text-center">
          <div className="max-w-2xl mx-auto px-6 lg:px-10">
            <h2 className="font-display text-3xl text-foreground mb-4">Looking for a quick bundle?</h2>
            <p className="text-muted-foreground mb-8">Our window treatment bundles start at $649/window with in-home consultation, custom fabrication, and expert installation.</p>
            <Link href="/bundles/window-treatments" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-primary/90 transition-colors">
              View Window Treatment Bundles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <FaqBlock faqs={FAQS} />
        <ContactStrip title="Ready to cover your windows properly?" sub="In-home consultation, custom fabrication, and expert installation. Fishers, IN." />
      </Layout>
    </>
  )
}
