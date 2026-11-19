// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=198-1674
// source=angular-starter/src/app/ds/menu-link.ts
// component=DsMenuLink
import figma from 'figma'
const instance = figma.selectedInstance
const style = instance.getEnum("Style", { "Standard": "Standard", "Strong": "Strong" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Focus": "", "Pressed": "", "Disabled": "Disabled" })
const label = instance.getString("Label")

export default {
  example: figma.code`<ds-menu-link style="${style}" ${state ? 'state="' + state + '"' : ''} label="${label}" />`,
  imports: ["import { DsMenuLink } from './ds/menu-link'"],
  id: "menu-link",
  metadata: { nestable: true },
}
