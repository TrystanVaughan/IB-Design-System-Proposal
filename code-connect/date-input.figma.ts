// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=301-3375
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/date-input.ts
// component=DsDateInput
import figma from 'figma'
const instance = figma.selectedInstance
const legend = instance.getString("Legend")
const hint = instance.getString("Hint")

export default {
  example: figma.code`<ds-date-input legend="${legend}" hint="${hint}" />`,
  imports: ["import { DsDateInput } from './ds/date-input'"],
  id: "date-input",
  metadata: { nestable: true },
}
