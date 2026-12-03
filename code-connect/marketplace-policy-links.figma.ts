// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-5403
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/policy-links.ts
// component=DsMarketplacePolicyLinks
import figma from 'figma'
const instance = figma.selectedInstance


export default {
  example: figma.code`<ds-marketplace-policy-links />`,
  imports: ["import { DsMarketplacePolicyLinks } from './products/marketplace/policy-links'"],
  id: "marketplace-policy-links",
  metadata: { nestable: true },
}
