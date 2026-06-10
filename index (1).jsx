import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import Layout from '../../components/Layout'
import SeoHead from '../../components/SeoHead'
import { PageHero, ContactStrip, FaqBlock } from '../../components/ui'

const PACKAGES = [
  {
    tier: 'Smart Start', name: 'Room Refresh', badge: 'Most Popular', from: '$649 / window',
    brand: 'Graber, Alta, Draper',
    desc: "One room that finally looks the way it should. You've been tolerating the wrong blinds for too long. This ends it — one visit, one room, done in 3 days.",
    includes: ['In-home consultation with full sample library', 'Custom fabrication to your exact window dimensions', "Expert installation — we don't leave until it's perfect", 'Warranty vault — every product documented digitally', "30-day follow-up call — we fix anything that isn't right"],
    link: 'https://www.urbaneupgrade.com/premium-offers/window-treatments-offers-carmel#book',
  },
  {
    tier: 'Smart Start', name: 'New Build Ready', badge: null, from: '$749 / window',
    brand: 'Graber, Alta, Draper',
    desc: 'Move into a home where every window is already done. New builds have one deadline: move-in day. We work around your timeline and cover every window before you arrive.',
    includes: ['Whole-home measurement & spec archive — every window documented', 'Phased installation around your move-in date', 'Multi-room bundle pricing — more rooms, better rate', 'Full warranty vault — transferable to future owners', "30-day follow-up after you've settled in"],
    link: 'https://www.urbaneupgrade.com/premium-offers/window-treatments-offers-carmel#book',
  },
]

const FAQS = [
  { q: 'What brands do you carry?', a: 'We carry Hunter Douglas, Graber, Lafayette, Alta, and Draper — brought to your home by a consultant who knows your finishes and light needs.' },
  { q: 'Is the in-home consultation really free?', a: 'Yes. We come to you with the full sample library for every Smart Start and above package. No charge, no obligation until you place your order.' },
  { q: 'How long does installation take?', a: 'Most single-room installs take 3 days from order to install. Whole-home projects are scheduled around your timeline and move-in date.' },
  { q: 'Can I add motorization later?', a: 'Absolutely. You can add motorization to any treatment at any stage — Hunter Douglas PowerView and Somfy are compatible with most of our product lines.' },
]

export default function WindowTreatmentsBundles() {
  return (
    <>
      <SeoHead
        title="Window Treatment Bundles — Carmel & Fishers IN"
        description="Custom window treatments for Hamilton County, IN. Room Refresh from $649/window. Hunter Douglas, Graber, and more. In-home consultation, custom fabrication, expert installation. Serving Carmel, Fishers, Westfield, Noblesville."
        canonical="https://www.urbaneupgrade.com/bundles/window-treatments"
      />
      <Layout>
        <PageHero
          eyebrow="Shop Bundles — Window Treatments"
          title="The windows are the last thing most homeowners fix. It's the first thing visitors notice."
          subtitle="Custom shades, blinds, drapery, and shutters. In-home consultation, custom fabrication, and professional installation — all in one visit."
        />

        <nav className="max-w-7xl mx-auto px-6 lg:px-10 pt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/bundles" className="hover:text-foreground transition-colors">Bundles</Link>
          <span>/</span>
          <span className="text-foreground">Window Treatments</span>
        </nav>

        <section className="py-16 border-b border-border" aria-label="Window treatment packages">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid lg:grid-cols-2 gap-6">
              {PACKAGES.map((pkg) => (
                <div key={pkg.name} className="border border-border bg-card p-8 hover:border-primary/30 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{pkg.tier}</span>
                      <h2 className="font-display text-2xl text-foreground mt-1">{pkg.name}</h2>
                    </div>
                    {pkg.badge && <span className="font-mono text-[9px] uppercase tracking-widest bg-primary/10 text-primary px-3 py-1">{pkg.badge}</span>}
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Starting from</p>
                  <p className="font-display text-3xl text-foreground mb-1">{pkg.from}</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-5">{pkg.brand}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{pkg.desc}</p>
                  <ul className="space-y-2 mb-8">
                    {pkg.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />{item}
                      </li>
                    ))}
                  </ul>
                  <a href={pkg.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-primary/90 transition-colors self-start">
                    Book Consultation <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqBlock faqs={FAQS} />
        <ContactStrip title="Ready to cover your windows properly?" sub="In-home consultation with full sample library. Custom fabrication. Expert install. Fishers, IN." />
      </Layout>
    </>
  )
}
