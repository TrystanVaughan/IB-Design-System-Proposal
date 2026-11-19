// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=78-595
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/icon-button.ts
// component=DsIconButton
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { "Primary": "Primary", "Secondary": "Secondary", "Tertiary": "Tertiary" })
const size = instance.getEnum("Size", { "SM": "SM", "MD": "MD", "LG": "LG" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Pressed": "", "Focus": "", "Disabled": "Disabled" })

export default {
  example: figma.code`<ds-icon-button variant="${variant}" size="${size}" ${state ? 'state="' + state + '"' : ''} />`,
  imports: ["import { DsIconButton } from './ds/icon-button'"],
  id: "icon-button",
  metadata: { nestable: true },
}
