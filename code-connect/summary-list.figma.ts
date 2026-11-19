// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=301-3447
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/summary-list.ts
// component=DsSummaryList
import figma from 'figma'
const instance = figma.selectedInstance
const breakpoint = instance.getEnum("Breakpoint", { "Desktop": "Desktop", "Mobile": "Mobile" })

export default {
  example: figma.code`<ds-summary-list breakpoint="${breakpoint}" />`,
  imports: ["import { DsSummaryList } from './ds/summary-list'"],
  id: "summary-list",
  metadata: { nestable: true },
}
