// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-315
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/directory-card.ts
// component=DsMarketplaceDirectoryCard
import figma from 'figma'
const instance = figma.selectedInstance
const name = instance.getString("Name")
const description = instance.getString("Description")
const state = instance.getEnum("State", { "Default": "Default", "Hover": "Hover", "Focus": "Focus" })

export default {
  example: figma.code`<ds-marketplace-directory-card name="${name}" description="${description}" state="${state}" />`,
  imports: ["import { DsMarketplaceDirectoryCard } from './products/marketplace/directory-card'"],
  id: "marketplace-directory-card",
  metadata: { nestable: true },
}
