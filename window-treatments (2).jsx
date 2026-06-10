import Link from 'next/link'
import { ArrowRight, Palette, Ruler } from 'lucide-react'
import Layout from '../../components/Layout'
import SeoHead from '../../components/SeoHead'
import { PageHero, ContactStrip } from '../../components/ui'

const PATHS = [
  {
    n: 'No. 1', tag: 'Curated', ref: 'CURATED', icon: Palette,
    title: 'The Signature Series', sub: 'Designer-selected, price known',
    desc: 'For homeowners who want a beautiful kitchen or bathroom without 47 decisions. Three pre-designed style packages with material selections already made by our designers. Faster start. Faster finish. Same fixed pricing.',
    bullets: ['3 curated designs to choose from', '1 showroom visit to finalize', '1 fixed timeline — 21 days from approval', '1 payment — no surprises'],
    links: [{ label: 'Curated Kitchens', href: '/remodels/curated-kitchens' }, { label: 'Curated Bathrooms', href: '/remodels/curated-bathrooms' }],
    img: 'https://images.unsplash.com/photo-1556909045-5b30d69f7e22?w=900&q=80',
  },
  {
    n: 'No. 2', tag: 'Personalized', ref: 'BESPOKE', icon: Ruler,
    title: 'The Bespoke Archive', sub: 'Fully custom, fully you',
    desc: 'For homeowners with a specific vision and the patience to refine it. Full design consultation in our Fishers showroom, complete material and layout freedom, and concierge project management from start to finish.',
    bullets: ['Full design consultation in our showroom', 'Material, layout, and finish freedom', 'Fixed-price contract once design is locked', 'Concierge project management start to finish'],
    links: [{ label: 'Custom Kitchens', href: '/remodels/custom-kitchens' }, { label: 'Custom Bathrooms', href: '/remodels/custom-bathrooms' }],
    img: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=900&q=80',
  },
]

const DIGITAL = [
  { val: '$38,700', label: 'Digital Suite Retail Value' },
  { val: '$0', label: 'Your Cost for the Suite' },
  { val: '12–18%', label: 'Average Resale Value Lift' },
  { val: '3', label: 'Slots Available This Quarter' },
]

const SUITE = [
  { n: '01', title: '3D As-Built Model + Digital Twin', val: '$8,500', desc: 'LiDAR-scanned, dimensionally-accurate 3D model delivered after construction. Useful for future renovations and impressing buyers.' },
  { n: '02', title: 'Professional Photo & Video Package', val: '$4,000', desc: 'Half-day architectural photo shoot delivering 40+ edited stills, a 90-second cinematic walkthrough, and vertical social cuts.' },
  { n: '03', title: 'AI Home Intelligence Report', val: '$3,200', desc: 'Materials used, labor log, permit history, comparable value impact, and a 10-year ROI projection — shareable with your appraiser or realtor.' },
  { n: '04', title: 'Transferable Warranty Vault', val: '$6,000', desc: 'Every warranty, permit, inspection report, and material spec hosted digitally — accessible via QR code and fully transferable to the next owner.' },
  { n: '05', title: 'Private Client Dashboard', val: '$3,000', desc: 'Live project portal during construction. Track value trajectory, set maintenance reminders, book future work, and access every document.' },
  { n: '06', title: 'Design Archive + Future-Phase Roadmap', val: '$10,000', desc: 'All finishes, SKUs, paint codes, tile patterns, and supplier contacts catalogued and archived with a designer-built future-phase sequencing plan.' },
]

export default function Remodels() {
  return (
    <>
      <SeoHead
        title="Kitchen & Bathroom Remodels — Carmel & Fishers IN"
        description="Full kitchen and bathroom remodels in Hamilton County, Indiana. Two paths: Curated Signature Series or fully Custom Bespoke Archive. Fixed pricing, W2 craftsmen, and a $38,700 digital suite included free."
        canonical="https://www.urbaneupgrade.com/remodels"
      />
      <Layout>
        <PageHero
          eyebrow="Remodel Studio"
          title="Two ways to remodel. You decide. We guide."
          subtitle="For kitchens and bathrooms across Hamilton County — both paths include fixed pricing and our full digital suite free."
        />

        {/* Digital Suite stats */}
        <div className="border-b border-border bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x divide-border">
            {DIGITAL.map(({ val, label }, i) => (
              <div key={i} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <p className="font-display text-3xl text-foreground">{val}</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Two paths */}
        <section className="py-20" aria-label="Remodel paths">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
            {PATHS.map((path, i) => (
              <div key={path.ref} className={`grid lg:grid-cols-2 gap-0 border border-border overflow-hidden`}>
                <div className={`relative ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img src={path.img} alt={path.title} className="w-full h-full object-cover min-h-[300px]" loading="lazy" />
                </div>
                <div className={`p-10 lg:p-14 flex flex-col justify-center ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{path.n}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest bg-primary/10 text-primary px-3 py-1">{path.tag}</span>
                  </div>
                  <h2 className="font-display text-3xl text-foreground mb-1">{path.title}</h2>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-5">{path.sub}</p>
                  <p className="text-muted-foreground leading-relaxed mb-6">{path.desc}</p>
                  <ul className="space-y-2 mb-8">
                    {path.bullets.map((b, j) => (
                      <li key={j} className="flex items-center gap-3 text-sm text-foreground">
                        <span className="w-5 h-5 rounded-full border border-primary/40 flex items-center justify-center flex-shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-3 flex-wrap">
                    {path.links.map((link) => (
                      <Link key={link.href} href={link.href} className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors">
                        {link.label} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Digital Suite */}
        <section className="py-20 border-t border-border bg-secondary/30" aria-label="Free digital suite included">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-12">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-3 block">Included Free With Every Remodel</span>
              <h2 className="font-display text-3xl lg:text-4xl text-foreground">The Digital Suite. $38,700 in value. $0 to you.</h2>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">Every full remodel project includes our complete digital deliverable package. Designed to protect your investment and maximize resale value.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SUITE.map((item) => (
                <div key={item.n} className="border border-border bg-card p-6">
                  <div className="flex items-start justify-between mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-primary">{item.n}</span>
                    <span className="font-mono text-[10px] text-muted-foreground">{item.val}</span>
                  </div>
                  <h3 className="font-display text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactStrip title="Ready to plan your remodel?" sub="Fixed pricing. W2 craftsmen. Full digital suite included. Serving Hamilton County, IN." />
      </Layout>
    </>
  )
}
