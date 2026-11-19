// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=160-696
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/nav-card.ts
// component=DsNavCard
import figma from 'figma'
const instance = figma.selectedInstance
const title = instance.getString("Title")
const description = instance.getString("Description")

export default {
  example: figma.code`<ds-nav-card title="${title}" description="${description}" />`,
  imports: ["import { DsNavCard } from './ds/nav-card'"],
  id: "nav-card",
  metadata: { nestable: true },
}
