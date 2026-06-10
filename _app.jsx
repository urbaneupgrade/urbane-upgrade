import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import Layout from '../../components/Layout'
import SeoHead from '../../components/SeoHead'
import { PageHero, ContactStrip, FaqBlock } from '../../components/ui'

const KITCHENS = [
  { ref: 'CURATED_K_01', name: 'Caramel Culinary', tagline: 'Clean. Elevated. Warm.', desc: 'A clean, elevated, and cohesive look. A warm kitchen without the overwhelm. Warm cabinet tones, quartz countertops, and coordinated hardware make this the effortless upgrade Hamilton County homeowners love.', img: 'https://images.unsplash.com/photo-1556909045-5b30d69f7e22?w=900&q=80', badge: null, link: 'https://www.urbaneupgrade.com/kitchen-remodeling-curated-kitchens-carmel/caramel-culinary' },
  { ref: 'CURATED_K_02', name: 'Soho Chef', tagline: 'Clean. Modern. Sharp.', desc: 'A statement kitchen that blends design, function, and everyday performance. Crisp white or two-tone cabinets, bold backsplash, and precision hardware for the homeowner who wants to impress.', img: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=900&q=80', badge: 'Most Popular', link: 'https://www.urbaneupgrade.com/kitchen-remodeling-curated-kitchens-carmel/soho-chef' },
  { ref: 'CURATED_K_03', name: 'Manhattan Gourmet', tagline: 'Elegant. Elevated. Timeless.', desc: 'A fully curated culinary space designed to impress, perform, and define your home. High-end quartz, custom cabinetry profiles, and architectural lighting for the kitchen that feels like a magazine cover.', img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=900&q=80', badge: null, link: 'https://www.urbaneupgrade.com/kitchen-remodeling-curated-kitchens-carmel/manhattan-gourmet' },
]

const STEPS = [
  { n: '01', title: 'Reserve Your Design', desc: 'Secure your spot with a refundable Design Concierge Retainer — $2,450.' },
  { n: '02', title: 'Design Reveal Session', desc: 'Finalize and approve everything in under 60 minutes at our showroom.' },
  { n: '03', title: 'We Handle the Rest', desc: 'Installed in as little as 21 days. One timeline. One payment.' },
]

const FAQS = [
  { q: 'Are cabinets made of hardwood?', a: 'We supply cabinets made by BRNO and 618 Cabinetry — both make hardwood doors and drawer fronts. Cabinet boxes are high-quality laminated plywood per industry standard.' },
  { q: 'Do you offer custom tiling?', a: 'Yes. Share a picture or a style and we can install the same for any size of tile.' },
  { q: 'Can I visit the showroom to see products?', a: 'Absolutely. Our Fishers showroom features tiles, flooring, countertops, and cabinets — designed for easy browsing and expert guidance.' },
  { q: "What's the typical timeline for a curated kitchen?", a: 'From Design Reveal approval, most curated kitchens are installed in 21 days. The entire process from reservation to walkthrough is typically 4–6 weeks.' },
]

export default function CuratedKitchens() {
  return (
    <>
      <SeoHead
        title="Curated Kitchen Remodels — Carmel & Fishers IN"
        description="Three professionally curated kitchen designs for Hamilton County homeowners. Choose Caramel Culinary, Soho Chef, or Manhattan Gourmet. Fixed pricing, W2 craftsmen, installed in 21 days. Showroom in Fishers, IN."
        canonical="https://www.urbaneupgrade.com/remodels/curated-kitchens"
      />
      <Layout>
        <PageHero
          eyebrow="Remodels — Curated Kitchens"
          title="Choose your kitchen. We handle everything else."
          subtitle="3 professionally curated kitchens. No shopping. No stress. Fixed quotes, clear timelines."
        />

        <nav className="max-w-7xl mx-auto px-6 lg:px-10 pt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/remodels" className="hover:text-foreground transition-colors">Remodels</Link>
          <span>/</span>
          <span className="text-foreground">Curated Kitchens</span>
        </nav>

        {/* Is this for you */}
        <section className="py-16 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-3 block">Is This for You?</span>
              <h2 className="font-display text-3xl text-foreground mb-6">Fixed quotes, clear timelines, curated.</h2>
              <div className="space-y-3 mb-6">
                {['You hate shopping at 6 different stores', "You'd rather not manage contractors and select 47 products", "You'd rather make one decision, not forty-nine"].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />{item}
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">Our curated kitchens are designed by our team, pre-sourced from our showroom, and installed by our own W2 craftsmen. You pick the look. We handle everything else — on a fixed price and a fixed timeline.</p>
            </div>
            <div className="space-y-4">
              {STEPS.map((step) => (
                <div key={step.n} className="border border-border p-6 flex gap-5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-primary flex-shrink-0">{step.n}</span>
                  <div>
                    <h3 className="font-display text-lg text-foreground mb-1">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Kitchen designs */}
        <section className="py-16 border-b border-border" aria-label="Curated kitchen designs">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-12">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-3 block">The Collection</span>
              <h2 className="font-display text-3xl lg:text-4xl text-foreground">Three curated kitchen designs.</h2>
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
              {KITCHENS.map((kitchen) => (
                <div key={kitchen.ref} className="border border-border bg-card group hover:border-primary/30 transition-colors overflow-hidden">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img src={kitchen.img} alt={`${kitchen.name} curated kitchen design — ${kitchen.tagline}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                    {kitchen.badge && (
                      <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 font-mono text-[9px] uppercase tracking-widest">{kitchen.badge}</div>
                    )}
                    <div className="absolute top-3 left-3 bg-background/85 backdrop-blur-sm px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest">{kitchen.ref}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl text-foreground mb-1">{kitchen.name}</h3>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">{kitchen.tagline}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">{kitchen.desc}</p>
                    <a href={kitchen.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors self-start">
                      Explore Design <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqBlock faqs={FAQS} />
        <ContactStrip title="Ready to choose your curated kitchen?" sub="Reserve your Design Concierge Retainer and we'll handle the rest. Fishers, IN showroom." />
      </Layout>
    </>
  )
}
