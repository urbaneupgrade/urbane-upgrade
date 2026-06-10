import Head from 'next/head'

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "name": "Urbane Upgrade",
  "legalName": "CraftsmanBilt LLC",
  "url": "https://www.urbaneupgrade.com",
  "logo": "https://media.base44.com/images/public/6a28b15afaa97ed07603ed6f/290c398d1_logo.png",
  "image": "https://media.base44.com/images/public/6a28b15afaa97ed07603ed6f/290c398d1_logo.png",
  "telephone": "+13179961088",
  "email": "office@urbaneupgrade.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12792 Ford Dr",
    "addressLocality": "Fishers",
    "addressRegion": "IN",
    "postalCode": "46038",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 39.9564,
    "longitude": -86.0121
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "08:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "08:00",
      "closes": "15:00"
    }
  ],
  "areaServed": [
    {"@type": "City", "name": "Carmel", "containedInPlace": {"@type": "State", "name": "Indiana"}},
    {"@type": "City", "name": "Fishers", "containedInPlace": {"@type": "State", "name": "Indiana"}},
    {"@type": "City", "name": "Westfield", "containedInPlace": {"@type": "State", "name": "Indiana"}},
    {"@type": "City", "name": "Noblesville", "containedInPlace": {"@type": "State", "name": "Indiana"}},
    {"@type": "City", "name": "Zionsville", "containedInPlace": {"@type": "State", "name": "Indiana"}}
  ],
  "serviceType": [
    "Kitchen Remodel", "Bathroom Remodel", "Window Treatments",
    "Tile Installation", "Home Renovation", "Interior Design"
  ],
  "priceRange": "$$",
  "sameAs": [
    "https://share.google/nUIa8KQrXCwLTmvqZ"
  ]
}

export default function SeoHead({ title, description, canonical, image }) {
  const fullTitle = title ? `${title} | Urbane Upgrade` : 'Urbane Upgrade — Home Renovation, Fishers IN'
  const metaDesc = description || 'Hamilton County\'s first e-commerce home upgrade experience. Fixed-price kitchen and bathroom remodels, quick win bundles, and digital tools. Serving Carmel, Fishers, Westfield, Noblesville.'
  const metaImage = image || 'https://media.base44.com/images/public/6a28b15afaa97ed07603ed6f/290c398d1_logo.png'
  const canonicalUrl = canonical || 'https://www.urbaneupgrade.com'

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Urbane Upgrade" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={canonicalUrl} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={metaImage} />

      {/* LocalBusiness Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
    </Head>
  )
}
