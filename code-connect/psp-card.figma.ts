// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=647-3058
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/psp-card.ts
// component=DsPspCard
import figma from 'figma'
const instance = figma.selectedInstance
const label = instance.getString("Label")
const title = instance.getString("Title")
const description = instance.getString("Description")
const showSeeAlso = instance.getBoolean("Show see also")
const breakpoint = instance.getEnum("Breakpoint", { "Desktop": "Desktop", "Mobile": "Mobile" })

export default {
  example: figma.code`<ds-psp-card label="${label}" title="${title}" description="${description}" [showSeeAlso]="${showSeeAlso}" breakpoint="${breakpoint}" />`,
  imports: ["import { DsPspCard } from './ds/psp-card'"],
  id: "psp-card",
  metadata: { nestable: true },
}
