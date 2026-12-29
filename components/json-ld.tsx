import { faqs } from '@/lib/faqs'

export function JsonLd() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Quintes Protocol',
    url: 'https://quintes.org',
    logo: 'https://quintes.org/logo.svg',
    description: 'Shariah-structured collateral infrastructure on Arbitrum. Mint QNT against BTC, ETH and stablecoin collateral at a minimum 200% collateral ratio.',
    sameAs: [
      'https://x.com/Quintesorg',
      'https://www.linkedin.com/company/quintesqnt/',
      'https://t.me/QuintesOfficial',
      'https://discord.com/invite/beKCMah6zh',
      'https://paragraph.com/@quintes',
    ],
    knowsAbout: ['DeFi', 'Islamic Finance', 'Blockchain', 'Overcollateralization', 'Tokenization'],
  }

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Quintes Protocol',
    url: 'https://quintes.org',
  }

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} />
    </>
  )
}
