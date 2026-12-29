import type { Metadata } from 'next'
import { PageShell, Section } from '@/components/page-shell'

export const metadata: Metadata = {
  title: 'Legal Disclaimer',
  description: 'Legal disclaimer for Quintes Protocol including the offering notice, risk disclosures and regulatory notices.',
  alternates: { canonical: 'https://quintes.org/legal' },
}

export default function LegalPage() {
  return (
    <PageShell
      title="Legal Disclaimer"
      subtitle="Please read carefully before engaging with Quintes Protocol."
    >
      <Section title="Offering Notice">
        <p>
          This website is for information only and is not an offer to sell or a solicitation of an offer to buy any security or token. Any offering of QTS will be made only through the offering documents on Republic (OpenDeal Broker LLC, member FINRA/SIPC), in the United States only to verified accredited investors under Rule 506(c) of Regulation D, and outside the United States only to non-U.S. persons under Regulation S. Tokens sold in the offering are restricted securities and may not be resold except as the securities laws permit. QNT is not offered to U.S. persons. Nothing on this site is investment, legal or tax advice.
        </p>
        <p>
          The issuer of QTS is Quintes Private Foundation (Liberia).
        </p>
      </Section>

      <Section title="Risk Disclosure">
        <p>
          Participation in decentralized finance (DeFi) protocols involves substantial risk, including the possible loss of all assets used in the protocol. Digital assets are highly volatile and unregulated in many jurisdictions. The value of QNT and any associated assets may increase or decrease significantly.
        </p>
        <p>
          Smart contracts may contain unforeseen vulnerabilities, whether or not they have been reviewed or audited. No blockchain protocol can guarantee absolute security. Users interact with the Quintes Protocol at their own risk.
        </p>
      </Section>

      <Section title="No Advice">
        <p>
          Nothing on this website, in our documentation, on our social media channels, or in any communications from Quintes Protocol constitutes financial, investment, tax, or legal advice. The Quintes Index is a governance-set parameter, not a return, and governance can change it. Nothing on this site promises any return.
        </p>
        <p>
          Before participating in any DeFi protocol, consult a qualified financial advisor familiar with digital assets and the regulatory requirements of your jurisdiction.
        </p>
      </Section>

      <Section title="Shariah Compliance Notice">
        <p>
          Quintes Protocol has engaged qualified Shariah scholars to review its mechanisms and strategies. However, individual religious interpretations may vary. Quintes Protocol does not guarantee that its operations will be deemed Shariah-compliant by all scholarly authorities or regulatory bodies in every jurisdiction.
        </p>
        <p>
          Users are encouraged to seek independent Shariah guidance from a qualified scholar before participating.
        </p>
      </Section>

      <Section title="Regulatory Notice — MENA Region">
        <p>
          <strong className="text-foreground/90">Saudi Arabia:</strong> Quintes Protocol is not licensed by the Saudi Capital Market Authority (CMA) or the Saudi Central Bank (SAMA). Residents of Saudi Arabia accessing this website do so at their own discretion and are solely responsible for compliance with applicable laws.
        </p>
        <p>
          <strong className="text-foreground/90">United Arab Emirates:</strong> Quintes Protocol is not registered with the Securities and Commodities Authority (SCA) or the Financial Services Regulatory Authority (FSRA) of ADGM, nor with the Dubai Financial Services Authority (DFSA).
        </p>
        <p>
          <strong className="text-foreground/90">General:</strong> The regulatory status of DeFi protocols varies by jurisdiction and is subject to rapid change. Access to Quintes Protocol may be restricted or prohibited in certain jurisdictions. It is your responsibility to verify local laws.
        </p>
      </Section>

      <Section title="Forward-Looking Statements">
        <p>
          This website contains forward-looking statements, including statements about protocol design, development plans and market adoption. These statements are based on current assumptions and are subject to significant uncertainty. Actual results may differ materially from projections.
        </p>
      </Section>

      <Section title="Restricted Jurisdictions">
        <p>
          The information on this website is not directed at persons in any jurisdiction where the distribution or use of such information is contrary to law or regulation. Nothing on this website is directed at U.S. persons except as part of an offering made through Republic under Rule 506(c) of Regulation D to verified accredited investors. QNT is not offered to U.S. persons. Other jurisdictions with crypto asset restrictions may also apply.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Legal inquiries: <a href="mailto:Rand@quintes.org" className="text-primary hover:text-primary/80 transition-colors">Rand@quintes.org</a>
        </p>
      </Section>
    </PageShell>
  )
}
