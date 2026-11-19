// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=81-199
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/tab.ts
// component=DsTab
import figma from 'figma'
const instance = figma.selectedInstance
const selected = instance.getEnum("Selected", { "Off": "Off", "On": "On" })
const label = instance.getString("Label")
const hasMenu = instance.getBoolean("Has menu")

export default {
  example: figma.code`<ds-tab selected="${selected}" label="${label}" [hasMenu]="${hasMenu}" />`,
  imports: ["import { DsTab } from './ds/tab'"],
  id: "tab",
  metadata: { nestable: true },
}
