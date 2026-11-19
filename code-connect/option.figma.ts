// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=103-440
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/option.ts
// component=DsOption
import figma from 'figma'
const instance = figma.selectedInstance
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Selected": "Selected", "Focus": "", "Disabled": "Disabled" })
const label = instance.getString("Label")

export default {
  example: figma.code`<ds-option ${state ? 'state="' + state + '"' : ''} label="${label}" />`,
  imports: ["import { DsOption } from './ds/option'"],
  id: "option",
  metadata: { nestable: true },
}
