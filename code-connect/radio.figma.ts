// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=79-613
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/radio.ts
// component=DsRadio
import figma from 'figma'
const instance = figma.selectedInstance
const selected = instance.getEnum("Selected", { "Off": "Off", "On": "On" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Focus": "", "Disabled": "Disabled", "Error": "Error" })
const label = instance.getString("Label")

export default {
  example: figma.code`<ds-radio selected="${selected}" ${state ? 'state="' + state + '"' : ''} label="${label}" />`,
  imports: ["import { DsRadio } from './ds/radio'"],
  id: "radio",
  metadata: { nestable: true },
}
