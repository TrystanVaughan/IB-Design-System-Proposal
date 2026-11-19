// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=78-365
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/button.ts
// component=DsButton
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { "Primary": "Primary", "Secondary": "Secondary", "Tertiary": "Tertiary", "Destructive": "Destructive" })
const size = instance.getEnum("Size", { "SM": "SM", "MD": "MD", "LG": "LG" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Pressed": "", "Focus": "", "Disabled": "Disabled" })
const label = instance.getString("Label")
const leadingIcon = instance.getBoolean("Leading icon")
const trailingIcon = instance.getBoolean("Trailing icon")

export default {
  example: figma.code`<ds-button variant="${variant}" size="${size}" ${state ? 'state="' + state + '"' : ''} label="${label}" [leadingIcon]="${leadingIcon}" [trailingIcon]="${trailingIcon}" />`,
  imports: ["import { DsButton } from './ds/button'"],
  id: "button",
  metadata: { nestable: true },
}
