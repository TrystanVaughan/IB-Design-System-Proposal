// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=342-2871
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/menu-item.ts
// component=DsMenuItem
import figma from 'figma'
const instance = figma.selectedInstance
const kind = instance.getEnum("Kind", { "Default": "Default", "Destructive": "Destructive" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Focus": "", "Disabled": "Disabled", "Selected": "Selected" })
const label = instance.getString("Label")
const showIcon = instance.getBoolean("Show icon")

export default {
  example: figma.code`<ds-menu-item kind="${kind}" ${state ? 'state="' + state + '"' : ''} label="${label}" [showIcon]="${showIcon}" />`,
  imports: ["import { DsMenuItem } from './ds/menu-item'"],
  id: "menu-item",
  metadata: { nestable: true },
}
