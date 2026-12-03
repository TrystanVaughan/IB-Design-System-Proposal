// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-3938
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/school-comments.ts
// component=DsMarketplaceSchoolComments
import figma from 'figma'
const instance = figma.selectedInstance
const rating = instance.getBoolean("Rating")
const state = instance.getEnum("State", { "With comments": "With comments", "None yet": "None yet", "Writing": "Writing", "Sent": "Sent", "Expanded": "Expanded" })
const width = instance.getEnum("Width", { "Wide": "Wide", "Medium": "Medium", "Narrow": "Narrow" })

export default {
  example: figma.code`<ds-marketplace-school-comments rating="${rating}" state="${state}" width="${width}" />`,
  imports: ["import { DsMarketplaceSchoolComments } from './products/marketplace/school-comments'"],
  id: "marketplace-school-comments",
  metadata: { nestable: true },
}
