// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-4605
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/comment-list-footer.ts
// component=DsMarketplaceCommentListFooter
import figma from 'figma'
const instance = figma.selectedInstance
const count = instance.getString("Count")
const state = instance.getEnum("State", { "More to show": "More to show", "Loading": "Loading", "All shown": "All shown", "Did not load": "Did not load" })
const width = instance.getEnum("Width", { "Wide": "Wide", "Narrow": "Narrow" })

export default {
  example: figma.code`<ds-marketplace-comment-list-footer count="${count}" state="${state}" width="${width}" />`,
  imports: ["import { DsMarketplaceCommentListFooter } from './products/marketplace/comment-list-footer'"],
  id: "marketplace-comment-list-footer",
  metadata: { nestable: true },
}
