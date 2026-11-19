// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=242-3295
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/number-stepper.ts
// component=DsNumberStepper
import figma from 'figma'
const instance = figma.selectedInstance
const state = instance.getEnum("State", { "Default": "Default", "Focus": "", "Error": "Error", "Disabled": "Disabled" })
const value = instance.getString("Value")

export default {
  example: figma.code`<ds-number-stepper ${state ? 'state="' + state + '"' : ''} value="${value}" />`,
  imports: ["import { DsNumberStepper } from './ds/number-stepper'"],
  id: "number-stepper",
  metadata: { nestable: true },
}
