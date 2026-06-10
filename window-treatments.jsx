import Link from 'next/link'
import { ArrowRight, Eye, Calculator, Users, Package } from 'lucide-react'
import Layout from '../components/Layout'
import SeoHead from '../components/SeoHead'
import { PageHero, ContactStrip } from '../components/ui'

const TOOLS = [
  {
    icon: Eye, ref: 'TOOL_01', title: 'The Visualizer', sub: 'Stop Imagining. Start Seeing.',
    desc: "Pinterest shows you someone else's kitchen. Our visualizer shows you yours — your cabinets, your countertops, your bathroom, your home — transformed in real time with the exact materials you're considering. No more decision paralysis. No more 'I hope this works.' Just confirmation before you commit.",
    cta: { label: 'Try the Visualizer', href: 'https://uuvisualizer.base44.app/' },
    detail: "Upload a picture of your space, make example selections, and see the 'After' picture.",
    external: true,
  },
  {
    icon: Calculator, ref: 'TOOL_02', title: 'Remodel Cost Calculator', sub: 'Real Pricing in 60 Seconds.',
    desc: "No 'we'll get back to you.' No salesperson. No bait-and-switch. Enter your project, your home, your finish level — and get instant pricing tuned to Hamilton County realities. Clay soil. HOA fees. Permit costs. Real numbers. Real fast. No email required.",
    cta: { label: 'Use Calculator', href: 'https://remodelcalculator.base44.app/' },
    detail: "Designed to give you realistic reference pricing. Compare different scenarios right here instead of 5 phone calls for 3 estimates.",
    external: true,
  },
  {
    icon: Users, ref: 'TOOL_03', title: 'Contractor Type Match', sub: 'The Right Pro, Not Just A Pro.',
    desc: "Hiring a luxury kitchen specialist for a basement framing job is how projects fail. Our matching algorithm asks seven questions about your project, budget, timeline, and communication style — then ranks five contractor types and routes you to the right one, based on your purchasing personality.",
    cta: { label: 'Find Your Contractor Type', href: 'https://www.urbaneupgrade.com/digital-tools-carmel#ToolsContractorQuiz' },
    detail: "A short quiz reveals your buying behavior to help you select the right type of contractor (handyman, small remodeler, design & build firm).",
    external: true,
  },
  {
    icon: Package, ref: 'TOOL_04', title: 'Pre-Built Remodel Packages', sub: 'E-Commerce Comes to Remodeling.',
    desc: "Pre-built packages mean we've already done the design work, sourced the materials, priced the labor, and built the timeline — and we're standing behind every number. You shop remodels the way you shop everything else in your life. Browse, compare, customize, commit.",
    cta: { label: 'Browse Packages', href: '/bundles' },
    detail: "Hamilton County's first true e-commerce home upgrade experience. Curated. Priced. Ready. No six-week quote cycles.",
    external: false,
  },
]

const WHY = [
  { title: 'The homeowner should be in control', desc: 'From the first click to the final walkthrough — not pressured, not confused, not at the mercy of someone with a clipboard.' },
  { title: 'Transparency removes the gamble', desc: "The old model of 'sign here, trust us' doesn't serve people making six-figure decisions. You deserve more than a quote on a napkin." },
  { title: 'Digital infrastructure = real value', desc: "Every tool we've built is designed to give your home a financial edge — at resale, with your appraiser, and for every future renovation." },
]

export default function DigitalTools() {
  return (
    <>
      <SeoHead
        title="Free Digital Tools — Visualizer, Calculator & Contractor Match"
        description="Free home remodel digital tools for Hamilton County, IN homeowners. Room visualizer, remodel cost calculator, and contractor type match quiz. No signup, no email required. Built by Urbane Upgrade in Fishers, Indiana."
        canonical="https://www.urbaneupgrade.com/digital-tools"
      />
      <Layout>
        <PageHero
          eyebrow="Digital Tools — Free, No Signup"
          title="The Remodeling Industry Just Got Disrupted."
          subtitle="Visualize, get a price, or find your purchasing personality. Three tools that replace the 3-estimate runaround — free on this site, no signup required."
        />

        {/* Manifesto */}
        <section className="py-16 border-b border-border bg-secondary/30">
          <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-4 block">Indianapolis, Meet the Future of Home Remodeling</span>
            <p className="text-muted-foreground text-lg leading-relaxed">
              For decades, remodeling in central Indiana has worked the same broken way. You call three contractors. You wait two weeks for quotes. You try to imagine what their words mean. You sign something you barely understand. You pray.
            </p>
            <p className="text-foreground text-lg leading-relaxed mt-4 font-medium">Urbane Upgrade is done with that.</p>
          </div>
        </section>

        {/* Tools — all content server-rendered for SEO */}
        <section className="py-16 border-b border-border" aria-label="Our free digital tools">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-6">
            {TOOLS.map((tool, i) => (
              <div key={i} className="grid lg:grid-cols-3 gap-0 border border-border overflow-hidden">
                <div className={`bg-secondary/40 p-8 lg:p-10 flex flex-col items-start justify-between ${i % 2 === 1 ? 'lg:order-3' : ''}`}>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-primary mb-4 block">{tool.ref}</span>
                    <div className="w-12 h-12 border border-primary/30 flex items-center justify-center mb-4">
                      <tool.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="font-display text-2xl text-foreground mb-1">{tool.title}</h2>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{tool.sub}</p>
                  </div>
                  {tool.external ? (
                    <a href={tool.cta.href} target="_blank" rel="noopener noreferrer"
                      className="mt-6 flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors">
                      {tool.cta.label} <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link href={tool.cta.href}
                      className="mt-6 flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors">
                      {tool.cta.label} <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
                <div className={`lg:col-span-2 p-8 lg:p-10 ${i % 2 === 1 ? 'lg:order-1 lg:col-start-1' : ''}`}>
                  <p className="text-muted-foreground leading-relaxed text-lg mb-6">{tool.desc}</p>
                  <div className="border-l-2 border-primary pl-5">
                    <p className="text-foreground text-sm">{tool.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why section */}
        <section className="py-16 border-b border-border" aria-label="Why we built these tools">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-12">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-3 block">Why We Built This</span>
              <h2 className="font-display text-3xl lg:text-4xl text-foreground">The remodeling industry has hidden behind opacity for fifty years.</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {WHY.map((item, i) => (
                <div key={i} className="border border-border p-8">
                  <h3 className="font-display text-lg text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-secondary/30">
          <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
            <h2 className="font-display text-3xl text-foreground mb-4">This Is Just the Beginning.</h2>
            <p className="text-muted-foreground mb-8">Other contractors will eventually try to copy this. We're already building what's next. For now — for the first time in Indianapolis remodeling history — you can plan, price, visualize, and book your remodel digitally, transparently, and on your terms.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://uuvisualizer.base44.app/" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-primary/90 transition-colors">
                Start with the Visualizer <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://remodelcalculator.base44.app/" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-border px-6 py-3 text-sm font-medium hover:bg-secondary transition-colors">
                Run the Calculator <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        <ContactStrip title="Ready to start your remodel?" sub="No phone calls. No pressure. No clipboards. Welcome to the future." />
      </Layout>
    </>
  )
}
