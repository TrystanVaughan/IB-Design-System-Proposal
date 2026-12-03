// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-5164
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/section-links.ts
// component=DsMarketplaceSectionLinks
import figma from 'figma'
const instance = figma.selectedInstance
const width = instance.getEnum("Width", { "Medium": "Medium", "Narrow": "Narrow" })

export default {
  example: figma.code`<ds-marketplace-section-links width="${width}" />`,
  imports: ["import { DsMarketplaceSectionLinks } from './products/marketplace/section-links'"],
  id: "marketplace-section-links",
  metadata: { nestable: true },
}
