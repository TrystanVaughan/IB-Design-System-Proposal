// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=189-1065
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/toc-item.ts
// component=DsTocItem
import figma from 'figma'
const instance = figma.selectedInstance
const level = instance.getEnum("Level", { "1": "1", "2": "2" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Focus": "", "Current": "Current" })
const label = instance.getString("Label")

export default {
  example: figma.code`<ds-toc-item level="${level}" ${state ? 'state="' + state + '"' : ''} label="${label}" />`,
  imports: ["import { DsTocItem } from './ds/toc-item'"],
  id: "toc-item",
  metadata: { nestable: true },
}
