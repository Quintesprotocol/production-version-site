/**
 * Homepage FAQ. Also feeds the FAQPage structured data in components/json-ld.tsx,
 * so search results always show the same answers as the page.
 * Wording follows the Reg D / Reg S copy review: describe the mechanism and its risks,
 * never promise a return, safety or growth.
 */
export const faqs = [
  {
    q: "How does minting work?",
    a: "You lock BTC, ETH or stablecoins in a vault and mint QNT up to that collateral's limit. Part of the protocol's excess collateral may be allocated to strategies approved by governance, and those strategies can lose money. You can repay QNT to unlock your collateral, or redeem QNT through the protocol, less fees.",
  },
  {
    q: "What is QNT?",
    a: "QNT is a synthetic token minted against collateral. Its protocol price, used for minting and redemption, follows the Quintes Index, which QTS governance sets. Its market price on exchanges can differ from the Index and can fall.",
  },
  {
    q: "How is QNT collateralized?",
    a: "The protocol targets at least $2 of collateral for every $1 of QNT. If collateral value drops, vaults are partly liquidated, and a reserve pool covers some shortfalls. Automated Proof of Collateral (APoC) checks collateral levels on-chain. These mechanisms reduce risk but cannot remove it: sharp price moves, smart-contract bugs or thin liquidity can cause losses.",
  },
  {
    q: "How does Quintes approach Shariah principles?",
    a: "The protocol's mechanisms and collateral policies have been reviewed by Shariah scholars against interest (Riba), excessive uncertainty (Gharar) and gambling (Maysir). Scholarly views may differ, and we encourage you to seek your own guidance.",
  },
  {
    q: "How is Quintes different from Luna/UST?",
    a: "UST was backed mainly by its own sister token. QNT is minted only against external collateral such as BTC, ETH and stablecoins, at a targeted 200% collateral ratio. Overcollateralization lowers some risks but does not remove them.",
  },
];
