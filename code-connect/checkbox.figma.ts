// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=79-573
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/checkbox.ts
// component=DsCheckbox
import figma from 'figma'
const instance = figma.selectedInstance
const checked = instance.getEnum("Checked", { "Off": "Off", "On": "On", "Mixed": "Mixed" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Focus": "", "Disabled": "Disabled", "Error": "Error" })
const label = instance.getString("Label")

export default {
  example: figma.code`<ds-checkbox checked="${checked}" ${state ? 'state="' + state + '"' : ''} label="${label}" />`,
  imports: ["import { DsCheckbox } from './ds/checkbox'"],
  id: "checkbox",
  metadata: { nestable: true },
}
