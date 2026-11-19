// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=181-954
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/clarifications.ts
// component=DsClarifications
import figma from 'figma'
const instance = figma.selectedInstance
const state = instance.getEnum("State", { "Note": "Note", "Collapsed": "Collapsed", "Expanded": "Expanded" })
const title = instance.getString("Title")
const body = instance.getString("Body")

export default {
  example: figma.code`<ds-clarifications state="${state}" title="${title}" body="${body}" />`,
  imports: ["import { DsClarifications } from './ds/clarifications'"],
  id: "clarifications",
  metadata: { nestable: true },
}
