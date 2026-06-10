import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Layout from '../../components/Layout'
import SeoHead from '../../components/SeoHead'
import { PageHero, ContactStrip, FaqBlock } from '../../components/ui'

const CATEGORIES = ['All', 'Accent Walls', 'Kitchen', 'Bathroom', 'Fireplace', 'Powder Room', 'Flooring', 'Lighting']

const BUNDLES = [
  { cat: 'Accent Walls', ref: 'BUNDLE_AW_01', title: 'Board & Batten', price: '$2,400', time: '1–2 days', includes: ['Install board & batten style trim', 'One feature wall (up to 12ft wide)', 'Caulk, fill & prime ready for paint', 'Professional cleanup'], link: 'https://www.urbaneupgrade.com/product/wainscoting-wall-reservation-deposit', img: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=800&q=80' },
  { cat: 'Accent Walls', ref: 'BUNDLE_AW_02', title: 'Shiplap', price: '$2,400', time: '1–2 days', includes: ['Install Shiplap style trim', 'One feature wall (up to 12ft wide)', 'Caulk, fill & prime ready for paint', 'Professional cleanup'], link: 'https://www.urbaneupgrade.com/product/wainscoting-wall-reservation-deposit', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80' },
  { cat: 'Accent Walls', ref: 'BUNDLE_AW_03', title: 'Wainscoting', price: '$2,400', time: '1–2 days', includes: ['Install wainscoting with chair rail', 'One feature wall (up to 20ft wide)', 'Caulk, fill & prime ready for paint', 'Professional cleanup'], link: 'https://www.urbaneupgrade.com/product/wainscoting-wall-reservation-deposit', img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80' },
  { cat: 'Kitchen', ref: 'BUNDLE_KT_01', title: 'Kitchen Sink Refresh', price: '$2,600', time: '1 day', includes: ['Replace kitchen sink, faucet, garbage disposal', 'Premium undermount sink & faucet installed', 'Clean & recaulk countertop edges', 'Professional cleanup & trash disposal'], link: 'https://www.urbaneupgrade.com/product/backsplash-install-small-reservation-deposit', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80' },
  { cat: 'Kitchen', ref: 'BUNDLE_KT_02', title: 'Kitchen Window Refresh', price: '$3,000', time: '1 day', includes: ['Custom shades for 3 standard kitchen windows', 'In-home measure & install', 'Motorization with remote', 'Clean-up & haul-away'], link: 'https://www.urbaneupgrade.com/product/backsplash-install-small-reservation-deposit', img: 'https://images.unsplash.com/photo-1556909045-5b30d69f7e22?w=800&q=80' },
  { cat: 'Kitchen', ref: 'BUNDLE_KT_03', title: 'Kitchen Rangehood Refresh', price: '$4,500', time: '2 days', includes: ['Replace rangehood with new', 'Replace tile backsplash up to 20 lin ft', 'Select tiles at showroom', 'Drywall & paint touchup', 'Clean-up & haul-away'], link: 'https://www.urbaneupgrade.com/product/backsplash-install-small-reservation-deposit', img: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80' },
  { cat: 'Kitchen', ref: 'BUNDLE_KT_04', title: 'Backsplash — 15 sq ft', price: '$1,640', time: '2 days', includes: ['Subway or square tiles up to 15 sq ft', 'Free tiles from showroom', 'Complete with Schluter edging', 'Clean-up'], link: 'https://www.urbaneupgrade.com/product/backsplash-install-small-reservation-deposit', img: 'https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?w=800&q=80' },
  { cat: 'Kitchen', ref: 'BUNDLE_KT_05', title: 'Backsplash — 30 sq ft', price: '$2,400', time: '2 days', includes: ['Subway or square tiles up to 30 sq ft', 'Free tiles from showroom', 'Complete with Schluter edging', 'Clean-up'], link: 'https://www.urbaneupgrade.com/product/backsplash-install-small-reservation-deposit', img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80' },
  { cat: 'Kitchen', ref: 'BUNDLE_KT_06', title: 'Backsplash — 45 sq ft', price: '$3,300', time: '2 days', includes: ['Subway or square tiles up to 45 sq ft', 'Free tiles from showroom', 'Complete with Schluter edging', 'Clean-up'], link: 'https://www.urbaneupgrade.com/product/backsplash-install-small-reservation-deposit', img: 'https://images.unsplash.com/photo-1556909144-f68b7e97f6f0?w=800&q=80' },
  { cat: 'Bathroom', ref: 'BUNDLE_BT_01', title: 'Shower Tile Cleanup', price: '$1,440', time: '1.5 days', includes: ['Regrout shower wall & floor tiles', 'Up to 20 sq ft', 'Professional cleanup'], link: 'https://www.urbaneupgrade.com/product/vanity---led-mirror-reservation-deposit', img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80' },
  { cat: 'Bathroom', ref: 'BUNDLE_BT_02', title: 'Vanity Swap (Labor Only)', price: '$1,800', time: '1.5 days', includes: ['Labor only — owner-provided materials', '60" double sink vanity, mirror & faucets', 'Replace shutoff valves', 'Drywall & paint touchup', 'Professional cleanup & trash disposal'], link: 'https://www.urbaneupgrade.com/product/vanity---led-mirror-reservation-deposit', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80' },
  { cat: 'Fireplace', ref: 'BUNDLE_FP_01', title: 'Fireplace Refresh', price: '$6,000', time: '2 days', includes: ['Tiles around fireplace insert', 'Replace mantel with new one-piece', 'Fix electrical & install TV with hidden wiring', 'Repair drywall & paint wall', 'Professional cleanup'], link: 'https://www.urbaneupgrade.com/product/copy-of-powder-room-refresh-reservation-deposit', img: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80' },
  { cat: 'Powder Room', ref: 'BUNDLE_PR_01', title: 'Powder Room Refresh', price: '$6,000', time: '3 days', includes: ['Designer wallpaper on one accent wall', 'Vanity cabinet refinishing in your color', 'New cabinet knobs & pulls', 'Caulk, fill, prime & paint room', 'Professional cleanup'], link: 'https://www.urbaneupgrade.com/product/powder-room-refresh-reservation-deposit', img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80' },
  { cat: 'Flooring', ref: 'BUNDLE_FL_01', title: 'Flooring Install Per Room', price: '$1,800', time: '1.5 days', includes: ['Replace with LVP or Hardwood (owner-provided)', "Up to 12'×12' room", 'Remove flooring, install new', 'Install new baseboard & quarter round', 'Caulk & paint', 'Professional cleanup & trash disposal'], link: 'https://www.urbaneupgrade.com/product/flooring-per-room-reservation-deposit', img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&q=80' },
  { cat: 'Lighting', ref: 'BUNDLE_LT_01', title: 'Canless LED Lights', price: '$1,500', time: '1 day', includes: ['Install up to 6 canless LED lights', 'Install new dimmer switch', 'Drywall repair existing ceiling light holes', 'Touchup paint ceiling', 'Professional cleanup & trash disposal'], link: 'https://www.urbaneupgrade.com/product/canless-lights-reservation-deposit', img: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80' },
]

const HOW_IT_WORKS = [
  { n: '01', title: 'Browse & Choose', desc: 'Browse all bundles with fixed prices, full scope descriptions, and material info.' },
  { n: '02', title: 'Buy Online or by Phone', desc: "Reserve with a deposit online, or call us if you'd prefer to talk it through first." },
  { n: '03', title: 'In-Home Confirmation', desc: 'Your concierge visits your home to confirm measurements and finalize selections.' },
  { n: '04', title: 'Approve the Contract', desc: "The number you agreed on is the number in the contract. No surprises, no fine print." },
  { n: '05', title: 'We Build It', desc: 'Our own W2 employees do all the work with regular updates — no monitoring required.' },
  { n: '06', title: 'Digital Suite Delivered', desc: 'Everything documented, archived, and ready for your next project or your next buyer.' },
]

const FAQS = [
  { q: 'Are prices really fixed?', a: "Yes. The number you see is the number you pay for the scope listed. We won't charge you more unless you change the scope — and even then, we tell you upfront before we touch anything." },
  { q: "What if I want a different material than what's listed?", a: "Most bundles allow showroom selections. Your concierge will walk you through options during the in-home confirmation visit." },
  { q: "Do your own employees do the work?", a: "Always. We have 9 full-time W2 craftsmen based in Hamilton County. We never use anonymous subcontractors." },
  { q: "How is this different from hiring a regular contractor?", a: "You see the price before you commit. You know exactly what's included. You get one point of contact and a fixed timeline. No clipboards, no callbacks, no mystery." },
]

export default function Bundles() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? BUNDLES : BUNDLES.filter(b => b.cat === active)

  return (
    <>
      <SeoHead
        title="Quick Win Bundles — Fixed-Price Home Upgrades"
        description="Pre-built, tightly-scoped home upgrade bundles for Carmel, Fishers, and Hamilton County IN. Kitchen, bathroom, accent wall, fireplace, flooring, and lighting installs. Fixed prices, installed in 1–3 days by W2 craftsmen."
        canonical="https://www.urbaneupgrade.com/bundles"
      />
      <Layout>
        <PageHero
          eyebrow="Shop First — Quick Win Bundles"
          title="Upgrades that finish in days."
          subtitle="Pre-built, tightly-scoped one-room bundles. Pre-priced. Pre-sourced. Installed by our own W2 employees in Hamilton County."
        />

        {/* Category filter */}
        <div className="sticky top-16 z-30 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 flex gap-2 overflow-x-auto hide-scrollbar">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`flex-shrink-0 font-mono text-[10px] uppercase tracking-widest px-4 py-2 border transition-colors ${
                  active === cat ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-muted-foreground hover:border-foreground hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
            <Link href="/bundles/window-treatments" className="flex-shrink-0 font-mono text-[10px] uppercase tracking-widest px-4 py-2 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors flex items-center gap-1">
              Window Treatments →
            </Link>
          </div>
        </div>

        {/* Bundle grid — all content server-rendered */}
        <section className="py-16" aria-label={`${active} bundles`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((bundle) => (
                <div key={bundle.ref} className="border border-border bg-card group hover:border-primary/30 transition-colors">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img src={bundle.img} alt={`${bundle.title} - ${bundle.cat} renovation in Hamilton County IN`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                    <div className="absolute top-3 left-3">
                      <span className="font-mono text-[9px] uppercase tracking-widest bg-background/85 backdrop-blur-sm px-2.5 py-1">{bundle.ref}</span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="font-mono text-[9px] uppercase tracking-widest bg-primary/90 text-primary-foreground px-2.5 py-1">{bundle.time}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{bundle.cat}</span>
                    <h2 className="font-display text-xl text-foreground mt-1 mb-3">{bundle.title}</h2>
                    <ul className="space-y-1 mb-5">
                      {bundle.includes.map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-primary mt-0.5 flex-shrink-0">—</span>{item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between border-t border-border pt-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Fixed Price</p>
                        <p className="font-display text-2xl text-foreground">{bundle.price}</p>
                      </div>
                      <a href={bundle.link} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-xs font-mono uppercase tracking-widest hover:bg-primary/90 transition-colors">
                        Reserve <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 border-t border-border bg-secondary/30" aria-label="How our bundle process works">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-12">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-3 block">The Process</span>
              <h2 className="font-display text-3xl lg:text-4xl text-foreground">How it works</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {HOW_IT_WORKS.map((step) => (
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
        <ContactStrip title="Ready to book your Quick Win Bundle?" sub="Reserve online or call us — same-day callbacks guaranteed. Licensed, insured, based in Fishers, IN." />
      </Layout>
    </>
  )
}
