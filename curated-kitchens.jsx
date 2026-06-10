import Link from 'next/link'
import Layout from '../../components/Layout'
import SeoHead from '../../components/SeoHead'
import { PageHero, ContactStrip, FaqBlock } from '../../components/ui'

const FAQS = [
  { q: 'What is included in a custom bathroom?', a: 'Everything: tile, vanity, fixtures, shower glass, lighting, mirrors, and all labor. Full scope defined at your design consultation.' },
  { q: 'Can I add a wet room or steam shower?', a: 'Yes. We install custom wet rooms, steam showers, and full bath-to-shower conversions. Your concierge will spec it at consultation.' },
  { q: "What's the minimum project size?", a: 'We take on full master bath and guest bath remodels. For smaller bathroom refreshes, see our Quick Win Bundles.' },
]

export default function CustomBathrooms() {
  return (
    <>
      <SeoHead
        title="Custom Bathroom Remodels — Carmel & Fishers IN"
        description="Fully custom bathroom remodels in Hamilton County, Indiana. Master bath, guest bath, wet rooms, steam showers. Fixed-price contracts, W2 craftsmen, Fishers showroom. Serving Carmel, Fishers, Westfield, Noblesville."
        canonical="https://www.urbaneupgrade.com/remodels/custom-bathrooms"
      />
      <Layout>
        <PageHero
          eyebrow="Remodels — Custom Bathrooms"
          title="Your bathroom. Exactly as you imagined."
          subtitle="Full design freedom, fixed-price contract, and W2 craftsmen. The master bath you've been planning deserves more than a template."
        />

        <nav className="max-w-7xl mx-auto px-6 lg:px-10 pt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/remodels" className="hover:text-foreground transition-colors">Remodels</Link>
          <span>/</span>
          <span className="text-foreground">Custom Bathrooms</span>
        </nav>

        <section className="py-16 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
            <img src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&q=80" alt="Custom bathroom remodel with designer tile and frameless glass shower" className="w-full aspect-[4/3] object-cover border border-border" loading="lazy" />
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-3 block">The Bespoke Archive — Bathrooms</span>
              <h2 className="font-display text-3xl lg:text-4xl text-foreground mb-6">Full design freedom. Zero surprises.</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Your master bath deserves more than a package. We bring a full sample library to our showroom consultation, help you select every tile, fixture, and finish — then lock it all into a fixed-price contract before we touch a single wall.</p>
              <p className="text-muted-foreground leading-relaxed mb-8">Wet rooms, steam showers, heated floors, frameless glass, free-standing tubs — everything is on the table. And everything is priced before you commit.</p>
              <div className="grid grid-cols-2 gap-4">
                {['Wet rooms & steam showers', 'Heated tile floors', 'Frameless glass enclosures', 'Free-standing soaking tubs', 'Custom tile patterns', 'Smart home integration'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="text-primary">—</span>{item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <FaqBlock faqs={FAQS} />
        <ContactStrip title="Ready to design your custom bathroom?" sub="Book a showroom consultation in Fishers, IN. Fixed pricing from day one." />
      </Layout>
    </>
  )
}
