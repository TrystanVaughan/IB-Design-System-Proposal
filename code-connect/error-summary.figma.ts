// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=284-10297
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/error-summary.ts
// component=DsErrorSummary
import figma from 'figma'
const instance = figma.selectedInstance
const links = instance.getEnum("Links", { "1": "1", "2": "2", "3": "3" })

export default {
  example: figma.code`<ds-error-summary links="${links}" />`,
  imports: ["import { DsErrorSummary } from './ds/error-summary'"],
  id: "error-summary",
  metadata: { nestable: true },
}
