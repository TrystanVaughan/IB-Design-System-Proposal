// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-2043
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/partner-form-embed.ts
// component=DsMarketplacePartnerFormEmbed
import figma from 'figma'
const instance = figma.selectedInstance
const state = instance.getEnum("State", { "Before load": "Before load", "Loaded": "Loaded", "Did not load": "Did not load" })
const width = instance.getEnum("Width", { "Wide": "Wide", "Narrow": "Narrow" })

export default {
  example: figma.code`<ds-marketplace-partner-form-embed state="${state}" width="${width}" />`,
  imports: ["import { DsMarketplacePartnerFormEmbed } from './products/marketplace/partner-form-embed'"],
  id: "marketplace-partner-form-embed",
  metadata: { nestable: true },
}
