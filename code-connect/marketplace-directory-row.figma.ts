// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-566
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/directory-row.ts
// component=DsMarketplaceDirectoryRow
import figma from 'figma'
const instance = figma.selectedInstance
const name = instance.getString("Name")
const relationship = instance.getString("Relationship")
const state = instance.getEnum("State", { "Default": "Default", "Hover": "Hover", "Focus": "Focus" })

export default {
  example: figma.code`<ds-marketplace-directory-row name="${name}" relationship="${relationship}" state="${state}" />`,
  imports: ["import { DsMarketplaceDirectoryRow } from './products/marketplace/directory-row'"],
  id: "marketplace-directory-row",
  metadata: { nestable: true },
}
