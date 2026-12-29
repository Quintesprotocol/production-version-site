import type { Metadata } from 'next'
import { PageShell, Section } from '@/components/page-shell'

export const metadata: Metadata = {
  title: 'About',
  description: 'How Quintes Protocol works: minting QNT against BTC, ETH and stablecoin collateral on Arbitrum, with a minimum 200% collateral ratio and mechanisms reviewed against Shariah principles.',
  alternates: { canonical: 'https://quintes.org/about' },
}

export default function AboutPage() {
  return (
    <PageShell
      title="About Quintes"
      subtitle="Transparent, overcollateralized infrastructure for using crypto assets on-chain, structured to follow Shariah principles."
    >
      <Section title="Our Mission">
        <p>
          Quintes Protocol addresses a gap in global finance: few on-chain tools let crypto holders use their assets as collateral under rules that are transparent, verifiable and structured to follow Shariah principles. In a market defined by volatility and opaque incentive structures, Quintes is built around overcollateralization and on-chain proof of collateral.
        </p>
        <p>
          Our name derives from <em>quintessence</em> — the purest, most concentrated form of a substance. That is what we set out to build: simple, verifiable collateral infrastructure on-chain.
        </p>
      </Section>

      <Section title="What is Quintes Protocol">
        <p>
          Quintes is a DeFi protocol running on Arbitrum. Users lock BTC, ETH, USDC or USDT as collateral to mint <strong>QNT</strong>, a synthetic token whose protocol price follows the Quintes Index. The Index is a parameter set by QTS governance. It is not a return, and governance can change it.
        </p>
        <p>
          The protocol targets at least two dollars of collateral for every dollar of QNT, checked on-chain through <strong>Automated Proof of Collateral (APoC)</strong>, a mechanism that monitors collateral ratios and triggers partial liquidation when a vault falls below its threshold.
        </p>
        <p>
          Part of the protocol's excess collateral may be allocated to third-party strategy managers approved through governance, such as market-neutral and arbitrage strategies. These strategies can lose money. QNT's market price can differ from the Index, and collateral values move with the market.
        </p>
      </Section>

      <Section title="Shariah Compliance">
        <p>
          Quintes is designed for users who want their on-chain activity to follow Islamic financial principles. The protocol's mechanisms and collateral policies have been reviewed by Shariah scholars. Scholarly views may differ, and we encourage you to seek your own guidance.
        </p>
        <p>
          Specifically, the protocol is structured to avoid:
        </p>
        <ul className="list-none space-y-2 pl-4 border-l border-primary/20">
          <li><span className="text-primary mr-2">—</span>Riba (interest) in any form</li>
          <li><span className="text-primary mr-2">—</span>Gharar (excessive uncertainty or speculation)</li>
          <li><span className="text-primary mr-2">—</span>Maysir (gambling-like mechanisms)</li>
          <li><span className="text-primary mr-2">—</span>Exposure to haram industries</li>
        </ul>
        <p>
          Quintes is being built with users in Saudi Arabia, the UAE, Qatar, Kuwait and the wider MENA region in mind.
        </p>
      </Section>

      <Section title="How It Works">
        <div className="space-y-4">
          <div className="border-l-2 border-primary/40 pl-4">
            <p className="text-foreground/90 mb-1">1. Lock collateral</p>
            <p>Connect a wallet and lock BTC, ETH, USDC or USDT in a vault on Arbitrum.</p>
          </div>
          <div className="border-l-2 border-primary/40 pl-4">
            <p className="text-foreground/90 mb-1">2. Mint QNT</p>
            <p>Mint QNT against your collateral, up to that asset's limit. QNT's protocol price follows the governance-set Quintes Index.</p>
          </div>
          <div className="border-l-2 border-primary/40 pl-4">
            <p className="text-foreground/90 mb-1">3. Repay or redeem</p>
            <p>Repay QNT to unlock your collateral, or redeem QNT through the protocol at the current Index price, less fees. Redemption depends on protocol liquidity and can be paused under governance rules.</p>
          </div>
        </div>
      </Section>

      <Section title="Security Model">
        <p>
          The protocol targets a minimum of $2 in collateral for every $1 of QNT in circulation, a 200% collateral ratio. If collateral values decline, APoC triggers partial liquidation, and a reserve pool can cover some shortfalls. These mechanisms reduce risk but cannot remove it: sharp price moves, smart-contract bugs or thin liquidity can cause losses.
        </p>
        <p>
          The model was developed over two years of research and market simulations. It differs from algorithmic designs such as Luna/UST, which were backed mainly by their own sister token: QNT is minted only against external collateral.
        </p>
      </Section>

      <Section title="Team Background">
        <p>
          Quintes is built by a team of token engineers, data scientists, cryptoeconomic researchers and finance professionals. Team members previously worked or studied at the organizations below. These organizations are not affiliated with or endorsing Quintes.
        </p>
        <ul className="list-none space-y-2 pl-4 border-l border-primary/20">
          <li><span className="text-primary mr-2">—</span>Binance — exchange infrastructure and market-making</li>
          <li><span className="text-primary mr-2">—</span>Morgan Stanley — traditional finance and risk modeling</li>
          <li><span className="text-primary mr-2">—</span>Chainlink — decentralized oracle infrastructure</li>
          <li><span className="text-primary mr-2">—</span>Consensys — Ethereum protocol development</li>
          <li><span className="text-primary mr-2">—</span>King's College London — quantitative research</li>
          <li><span className="text-primary mr-2">—</span>University College London — cryptoeconomic modeling</li>
          <li><span className="text-primary mr-2">—</span>Algorand — Layer-1 blockchain architecture</li>
        </ul>
      </Section>

      <Section title="Technology">
        <p>
          Quintes is deployed on <strong>Arbitrum One</strong>, Ethereum's leading Layer-2 network, offering fast settlement, low transaction costs, and full EVM compatibility. The protocol's smart contracts implement the APoC mechanism and are designed for auditability and transparency.
        </p>
        <p>
          Any off-chain strategies are run by governance-approved managers, while proof of collateral is published on-chain.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          For institutional inquiries, partnership proposals, or Shariah compliance questions, contact us at{' '}
          <a href="mailto:Rand@quintes.org" className="text-primary hover:text-primary/80 transition-colors">
            Rand@quintes.org
          </a>
        </p>
      </Section>
    </PageShell>
  )
}
