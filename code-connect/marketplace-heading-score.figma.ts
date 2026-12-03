// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-4646
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/heading-score.ts
// component=DsMarketplaceHeadingScore
import figma from 'figma'
const instance = figma.selectedInstance
const score = instance.getString("Score")
const label = instance.getString("Label")
const sourceLine = instance.getString("Source line")
const layout = instance.getEnum("Layout", { "Beside heading": "Beside heading", "Under heading": "Under heading" })

export default {
  example: figma.code`<ds-marketplace-heading-score score="${score}" label="${label}" sourceLine="${sourceLine}" layout="${layout}" />`,
  imports: ["import { DsMarketplaceHeadingScore } from './products/marketplace/heading-score'"],
  id: "marketplace-heading-score",
  metadata: { nestable: true },
}
