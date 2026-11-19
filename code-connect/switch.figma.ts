// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=79-650
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/switch.ts
// component=DsSwitch
import figma from 'figma'
const instance = figma.selectedInstance
const on = instance.getEnum("On", { "Off": "Off", "On": "On" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Focus": "", "Disabled": "Disabled" })
const label = instance.getString("Label")

export default {
  example: figma.code`<ds-switch on="${on}" ${state ? 'state="' + state + '"' : ''} label="${label}" />`,
  imports: ["import { DsSwitch } from './ds/switch'"],
  id: "switch",
  metadata: { nestable: true },
}
