// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=855-4439
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/tag.ts
// component=DsTag
import figma from 'figma'
const instance = figma.selectedInstance
const type = instance.getEnum("Type", { "Filter": "Filter", "Removable": "Removable" })
const selected = instance.getEnum("Selected", { "Off": "Off", "On": "On" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Pressed": "", "Focus": "", "Disabled": "Disabled" })
const label = instance.getString("Label")

export default {
  example: figma.code`<ds-tag type="${type}" selected="${selected}" ${state ? 'state="' + state + '"' : ''} label="${label}" />`,
  imports: ["import { DsTag } from './ds/tag'"],
  id: "tag",
  metadata: { nestable: true },
}
