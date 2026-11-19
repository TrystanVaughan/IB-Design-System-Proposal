// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=78-616
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/link.ts
// component=DsLink
import figma from 'figma'
const instance = figma.selectedInstance
const size = instance.getEnum("Size", { "Default": "Default", "Small": "Small" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Pressed": "", "Focus": "", "Disabled": "Disabled" })
const label = instance.getString("Label")
const trailingIcon = instance.getBoolean("Trailing icon")

export default {
  example: figma.code`<ds-link size="${size}" ${state ? 'state="' + state + '"' : ''} label="${label}" [trailingIcon]="${trailingIcon}" />`,
  imports: ["import { DsLink } from './ds/link'"],
  id: "link",
  metadata: { nestable: true },
}
