// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=301-3486
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/step-indicator.ts
// component=DsStepIndicator
import figma from 'figma'
const instance = figma.selectedInstance
const step = instance.getEnum("Step", { "1": "1", "2": "2", "3": "3" })

export default {
  example: figma.code`<ds-step-indicator step="${step}" />`,
  imports: ["import { DsStepIndicator } from './ds/step-indicator'"],
  id: "step-indicator",
  metadata: { nestable: true },
}
