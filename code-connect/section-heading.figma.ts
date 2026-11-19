// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=160-787
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/section-heading.ts
// component=DsSectionHeading
import figma from 'figma'
const instance = figma.selectedInstance
const link = instance.getEnum("Link", { "On": "On", "Off": "Off" })
const title = instance.getString("Title")

export default {
  example: figma.code`<ds-section-heading link="${link}" title="${title}" />`,
  imports: ["import { DsSectionHeading } from './ds/section-heading'"],
  id: "section-heading",
  metadata: { nestable: true },
}
