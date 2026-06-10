import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react'

const NAV = [
  {
    label: 'Shop Bundles',
    href: '/bundles',
    children: [
      { label: 'All Quick Win Bundles', href: '/bundles' },
      { label: 'Window Treatments', href: '/bundles/window-treatments' },
    ],
  },
  {
    label: 'Remodels',
    href: '/remodels',
    children: [
      { label: 'Remodel Overview', href: '/remodels' },
      { label: 'Curated Kitchens', href: '/remodels/curated-kitchens' },
      { label: 'Curated Bathrooms', href: '/remodels/curated-bathrooms' },
      { label: 'Custom Kitchens', href: '/remodels/custom-kitchens' },
      { label: 'Custom Bathrooms', href: '/remodels/custom-bathrooms' },
      { label: 'Window Treatments', href: '/remodels/window-treatments' },
    ],
  },
  { label: 'Digital Tools', href: '/digital-tools' },
  { label: 'Contact', href: '/contact' },
]

const SHOP_LINKS = [
  { label: 'Quick Win Bundles', href: '/bundles' },
  { label: 'Curated Kitchens', href: '/remodels/curated-kitchens' },
  { label: 'Curated Bathrooms', href: '/remodels/curated-bathrooms' },
  { label: 'Custom Kitchens', href: '/remodels/custom-kitchens' },
  { label: 'Custom Bathrooms', href: '/remodels/custom-bathrooms' },
  { label: 'Window Treatments', href: '/bundles/window-treatments' },
]

const REMODEL_LINKS = [
  { label: 'Remodel Overview', href: '/remodels' },
  { label: 'Curated Path', href: '/remodels/curated-kitchens' },
  { label: 'Custom Path', href: '/remodels/custom-kitchens' },
  { label: 'Window Treatments (Elevated)', href: '/remodels/window-treatments' },
]

const COMPANY_LINKS = [
  { label: 'Digital Tools', href: '/digital-tools' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Google Reviews', href: 'https://share.google/nUIa8KQrXCwLTmvqZ', external: true },
]

export default function Layout({ children, transparentNav = false }) {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const navRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [router.pathname])

  useEffect(() => {
    function handleClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenDropdown(null)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const transparent = transparentNav && !scrolled

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          transparent ? 'bg-transparent' : 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <Link href="/" className="font-display text-xl tracking-tight text-foreground">
            Urbane Upgrade
          </Link>

          <div className="hidden md:flex items-center gap-6 relative">
            {NAV.map((item) => (
              <div key={item.label} className="relative">
                {item.children ? (
                  <button
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                    className={`flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest transition-colors ${
                      transparent ? 'text-white/80 hover:text-white' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`w-3 h-3 transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`font-mono text-[11px] uppercase tracking-widest transition-colors ${
                      transparent ? 'text-white/80 hover:text-white' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 min-w-[220px] bg-background border border-border shadow-lg z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-5 py-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors border-b border-border last:border-0"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:3179961088"
              className={`hidden md:block font-mono text-[11px] tracking-widest transition-colors ${
                transparent ? 'text-white/70 hover:text-white' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              317-996-1088
            </a>
            <Link
              href="/contact"
              className="hidden md:flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-xs font-mono uppercase tracking-widest hover:bg-primary/90 transition-colors"
            >
              Contact Us
            </Link>
            <button
              className={`md:hidden transition-colors ${transparent ? 'text-white' : 'text-foreground'}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-background border-b border-border">
            <div className="px-6 py-4">
              {NAV.map((item) => (
                <div key={item.label}>
                  <Link href={item.href} className="block py-3 font-mono text-[11px] uppercase tracking-widest text-foreground border-b border-border">
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pl-4">
                      {item.children.slice(1).map((child) => (
                        <Link key={child.href} href={child.href} className="block py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          — {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a href="tel:3179961088" className="font-mono text-[11px] tracking-widest text-muted-foreground">317-996-1088</a>
                <Link href="/contact" className="bg-primary text-primary-foreground px-5 py-2.5 text-xs font-mono uppercase tracking-widest text-center">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-secondary/30 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2 lg:col-span-1">
              <Link href="/" className="font-display text-xl text-foreground mb-4 block">Urbane Upgrade</Link>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-4">
                Hamilton County's first true e-commerce home upgrade experience. Designed, sourced, and installed by our own W2 employees in Fishers, Indiana.
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
                Serving Carmel · Fishers · Westfield · Noblesville · Zionsville
              </p>
              <div className="space-y-1 text-sm">
                <p><a href="tel:3179961088" className="text-muted-foreground hover:text-foreground transition-colors">317-996-1088</a></p>
                <p><a href="mailto:office@urbaneupgrade.com" className="text-muted-foreground hover:text-foreground transition-colors">office@urbaneupgrade.com</a></p>
                <p className="text-muted-foreground">12792 Ford Dr, Fishers, IN 46038</p>
              </div>
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-foreground mb-4">Shop Bundles</h4>
              <ul className="space-y-2">
                {SHOP_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-muted-foreground text-sm hover:text-foreground transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-foreground mb-4">Remodels</h4>
              <ul className="space-y-2">
                {REMODEL_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-muted-foreground text-sm hover:text-foreground transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-foreground mb-4">Company</h4>
              <ul className="space-y-2">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{link.label}</a>
                    ) : (
                      <Link href={link.href} className="text-muted-foreground text-sm hover:text-foreground transition-colors">{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-foreground mb-3">Digital Tools</h4>
                <ul className="space-y-2">
                  {[
                    { label: 'Visualizer', href: 'https://uuvisualizer.base44.app/' },
                    { label: 'Remodel Calculator', href: 'https://remodelcalculator.base44.app/' },
                    { label: 'Kitchen Estimator', href: 'https://quiz.urbaneupgrade.com/kitchenstyle/' },
                  ].map((link) => (
                    <li key={link.label}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{link.label} ↗</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              © {new Date().getFullYear()} Urbane Upgrade · CraftsmanBilt LLC · All Rights Reserved.
            </p>
            <div className="flex gap-6">
              <a href="https://www.urbaneupgrade.com/instant-project-pricing-guide" target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-primary hover:text-primary/80 transition-colors">How Online Pricing Works →</a>
              <a href="https://www.urbaneupgrade.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">Privacy</a>
              <a href="https://www.urbaneupgrade.com/terms" target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
