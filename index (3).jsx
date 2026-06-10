import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import Layout from '../../components/Layout'
import SeoHead from '../../components/SeoHead'
import { PageHero, ContactStrip, FaqBlock } from '../../components/ui'

const BATHROOMS = [
  { ref: 'CURATED_B_01', name: 'Coastal Calm', tagline: 'Light. Airy. Serene.', desc: 'White oak vanity, matte white fixtures, soft zellige tile, and warm lighting. A spa-like retreat that photographs beautifully and adds measurable resale value to any Hamilton County home.', img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&q=80', badge: 'Most Popular' },
  { ref: 'CURATED_B_02', name: 'Carbon & Gold', tagline: 'Bold. Modern. Dramatic.', desc: 'Charcoal tile, brushed gold fixtures, floating vanity, and backlit mirror. A master bath that makes a statement. The highest-impact upgrade for homeowners preparing to sell or impress.', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=900&q=80', badge: null },
  { ref: 'CURATED_B_03', name: 'Warm Neutral', tagline: 'Timeless. Refined. Classic.', desc: 'Warm beige tile, chrome fixtures, classic subway accents, and frameless glass. The bathroom that never goes out of style — and the one that gets the most compliments from buyers.', img: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80', badge: null },
]

const FAQS = [
  { q: 'What is included in a curated bathroom remodel?', a: 'Tile, vanity, mirror, fixtures, lighting, and all labor. Your concierge will walk through the full scope at your Design Reveal session.' },
  { q: 'Can I upgrade to a frameless glass shower?', a: 'Yes. Frameless glass can be added to any curated bathroom design. Your concierge will spec it during the Design Reveal.' },
  { q: "What's the timeline?", a: 'From Design Reveal approval: most curated bathrooms are complete in 14–21 days.' },
  { q: 'Do I need to provide anything?', a: 'No. We supply everything — tile, vanity, fixtures, hardware. You make one design decision at the showroom. We handle the rest.' },
]

export default function CuratedBathrooms() {
  return (
    <>
      <SeoHead
        title="Curated Bathroom Remodels — Carmel & Fishers IN"
        description="Three professionally curated bathroom designs for Hamilton County, Indiana. Coastal Calm, Carbon & Gold, or Warm Neutral. Fixed pricing, W2 craftsmen, installed in 14–21 days. Showroom in Fishers, IN."
        canonical="https://www.urbaneupgrade.com/remodels/curated-bathrooms"
      />
      <Layout>
        <PageHero
          eyebrow="Remodels — Curated Bathrooms"
          title="Three bathrooms. One decision. We do the rest."
          subtitle="Designer-curated bathroom packages with fixed pricing and W2 craftsmen. Hamilton County's fastest path to a spa-level bathroom."
        />

        <nav className="max-w-7xl mx-auto px-6 lg:px-10 pt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/remodels" className="hover:text-foreground transition-colors">Remodels</Link>
          <span>/</span>
          <span className="text-foreground">Curated Bathrooms</span>
        </nav>

        <section className="py-16 border-b border-border" aria-label="Curated bathroom designs">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-12">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-3 block">The Collection</span>
              <h2 className="font-display text-3xl lg:text-4xl text-foreground">Three curated bathroom designs.</h2>
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
              {BATHROOMS.map((bathroom) => (
                <div key={bathroom.ref} className="border border-border bg-card group hover:border-primary/30 transition-colors overflow-hidden">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img src={bathroom.img} alt={`${bathroom.name} curated bathroom — ${bathroom.tagline}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                    {bathroom.badge && <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 font-mono text-[9px] uppercase tracking-widest">{bathroom.badge}</div>}
                    <div className="absolute top-3 left-3 bg-background/85 backdrop-blur-sm px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest">{bathroom.ref}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl text-foreground mb-1">{bathroom.name}</h3>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">{bathroom.tagline}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">{bathroom.desc}</p>
                    <Link href="/contact" className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors self-start">
                      Reserve Design <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqBlock faqs={FAQS} />
        <ContactStrip title="Ready to choose your curated bathroom?" sub="One design decision. Fixed pricing. Done in 14–21 days. Fishers, IN showroom." />
      </Layout>
    </>
  )
}
