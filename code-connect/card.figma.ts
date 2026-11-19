// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=81-250
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/card.ts
// component=DsCard
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { "Outlined": "Outlined", "Raised": "Raised", "Selected": "Selected" })
const eyebrow = instance.getString("Eyebrow")
const title = instance.getString("Title")
const body = instance.getString("Body")

export default {
  example: figma.code`<ds-card variant="${variant}" eyebrow="${eyebrow}" title="${title}" body="${body}" />`,
  imports: ["import { DsCard } from './ds/card'"],
  id: "card",
  metadata: { nestable: true },
}
