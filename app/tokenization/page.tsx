import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell, Section } from '@/components/page-shell'
import { Footer } from '@/components/footer'

// Copy follows the Quintes Copy Review (Reg D 506(c) / Reg S): describe planned
// mechanisms and their risks; no yields, returns, dates or partner names.

export const metadata: Metadata = {
  title: 'Tokenization',
  description:
    'Planned Quintes products for real-world assets: tokenized assets as collateral for minting QNT, and tokenization infrastructure for issuers on Arbitrum. In development.',
  alternates: { canonical: 'https://quintes.org/tokenization' },
}

const products = [
  {
    tag: 'Planned',
    title: 'Real-world assets as collateral',
    description:
      'Lock tokenized real-world assets, such as tokenized sukuk or asset-backed tokens approved through governance, as collateral to mint QNT under the same overcollateralization rules as BTC and ETH.',
  },
  {
    tag: 'Planned',
    title: 'Tokenization infrastructure',
    description:
      'Tools for issuers to represent assets such as real estate, sukuk or fund interests as tokens on Arbitrum, with on-chain ownership records and holder eligibility controls.',
  },
]

const clip =
  'polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)'

function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="space-y-4">
      {items.map((s, i) => (
        <div key={s.title} className="border-l-2 border-primary/40 pl-4">
          <p className="text-foreground/90 mb-1">
            {i + 1}. {s.title}
          </p>
          <p>{s.text}</p>
        </div>
      ))}
    </div>
  )
}

function Dashes({ items }: { items: string[] }) {
  return (
    <ul className="list-none space-y-2 pl-4 border-l border-primary/20">
      {items.map((t) => (
        <li key={t}>
          <span className="text-primary mr-2">—</span>
          {t}
        </li>
      ))}
    </ul>
  )
}

export default function TokenizationPage() {
  return (
    <>
      <PageShell
        title="Tokenization"
        subtitle="Planned products for bringing real-world assets on-chain, structured to follow Shariah principles."
      >
        <div
          className="flex items-start gap-3 px-5 py-4 border border-primary/50 bg-primary/5"
          style={{ clipPath: clip }}
        >
          <span className="inline-block size-2 rounded-full bg-primary mt-1.5 shadow-glow shadow-primary/50 shrink-0" />
          <p>
            <strong className="text-foreground/90">In development.</strong> Nothing on this page is live yet, and the
            features described may change or not launch. This page is not an offer of any token, security or tokenized
            asset.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {products.map((p) => (
            <div
              key={p.title}
              className="group p-6 bg-background border border-primary/30 hover:border-primary/60 transition-all duration-300 relative"
              style={{ clipPath: clip }}
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary">{p.tag}</span>
              <h3 className="font-mono text-lg text-foreground mt-2 mb-2 uppercase">{p.title}</h3>
              <p className="font-mono text-sm text-foreground/70">{p.description}</p>
            </div>
          ))}
        </div>

        <Section title="Why tokenized assets">
          <p>
            Tokenization records ownership of an asset, or a claim on it, on a blockchain. That can make transfers,
            settlement and verification faster and easier to check than paper or siloed registries. Quintes aims to
            connect tokenized assets to on-chain collateral infrastructure while keeping each asset&apos;s structure
            reviewable against Shariah principles.
          </p>
        </Section>

        <Section title="Real-world assets as collateral">
          <p>
            QNT is designed to be minted against BTC, ETH and stablecoins. The plan is to add tokenized real-world assets
            as further collateral types, one at a time, each approved through QTS governance.
          </p>
          <Steps
            items={[
              {
                title: 'Asset approval',
                text: 'Governance reviews each tokenized asset, its issuer, custody arrangements and Shariah structure, and sets its collateral limit.',
              },
              {
                title: 'Lock and mint',
                text: 'Holders of an approved asset lock it in a vault and mint QNT against it, under the same minimum 200% collateral ratio target as other collateral.',
              },
              {
                title: 'Monitoring',
                text: 'Automated Proof of Collateral tracks the vault on-chain. If its value falls below the threshold, the vault is partly liquidated.',
              },
            ]}
          />
          <p>
            Tokenized real-world assets carry risks that crypto collateral does not. Their value depends on off-chain
            custodians, issuers and legal agreements, their prices may update less often, and selling them during a
            liquidation can take longer or cost more.
          </p>
        </Section>

        <Section title="Tokenization infrastructure">
          <p>
            For issuers, Quintes plans to offer infrastructure to bring assets on-chain on Arbitrum. The planned scope
            includes:
          </p>
          <Dashes
            items={[
              'Token issuance for assets such as real estate, sukuk and fund interests',
              'Holder eligibility controls, so transfers are limited to approved wallets where rules require it',
              'On-chain ownership records and proof of the underlying collateral',
              'Shariah review of the asset structure before issuance',
              'An option to make issued tokens eligible as Quintes collateral, subject to governance approval',
            ]}
          />
          <p>
            Issuers remain responsible for the legal and regulatory status of their own assets and offerings. Quintes
            would provide the technology and does not offer or sell the tokenized assets itself.
          </p>
        </Section>

        <Section title="Shariah approach">
          <p>
            Assets would be screened before they are tokenized or accepted as collateral. The screen is structured to
            exclude:
          </p>
          <Dashes
            items={[
              'Riba (interest-bearing structures)',
              'Gharar (excessive uncertainty in the contract)',
              'Maysir (gambling-like features)',
              'Exposure to haram industries',
            ]}
          />
          <p>Scholarly views may differ, and we encourage you to seek your own guidance.</p>
        </Section>

        <Section title="Get involved">
          <p>
            To hear when tokenization features are ready, join the{' '}
            <Link href="/#whitelist" className="text-primary hover:text-primary/80 transition-colors">
              waitlist
            </Link>
            . Joining does not reserve tokens or any allocation.
          </p>
          <p>
            Issuers and asset managers interested in tokenizing assets can contact{' '}
            <a href="mailto:Rand@quintes.org" className="text-primary hover:text-primary/80 transition-colors">
              Rand@quintes.org
            </a>
            .
          </p>
        </Section>

        <p className="text-xs text-foreground/40">
          This page describes planned products and contains forward-looking statements. See the{' '}
          <Link href="/legal" className="underline hover:text-foreground/60 transition-colors">
            Legal Disclaimer
          </Link>{' '}
          for the full offering notice.
        </p>
      </PageShell>
      <Footer />
    </>
  )
}
