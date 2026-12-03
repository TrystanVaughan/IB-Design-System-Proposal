// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-705
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/filter-group-header.ts
// component=DsMarketplaceFilterGroupHeader
import figma from 'figma'
const instance = figma.selectedInstance
const title = instance.getString("Title")
const open = instance.getEnum("Open", { "Off": "Off", "On": "On" })
const state = instance.getEnum("State", { "Default": "Default", "Focus": "Focus", "Hover": "Hover" })

export default {
  example: figma.code`<ds-marketplace-filter-group-header title="${title}" open="${open}" state="${state}" />`,
  imports: ["import { DsMarketplaceFilterGroupHeader } from './products/marketplace/filter-group-header'"],
  id: "marketplace-filter-group-header",
  metadata: { nestable: true },
}
