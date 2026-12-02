// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=864-4534
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/avatar.ts
// component=DsAvatar
import figma from 'figma'
const instance = figma.selectedInstance
const initials = instance.getString("Initials")
const type = instance.getEnum("Type", { "Initials": "Initials", "Icon": "Icon" })
const size = instance.getEnum("Size", { "SM": "SM", "MD": "MD", "LG": "LG" })
const tone = instance.getEnum("Tone", { "Neutral": "Neutral", "Brand": "Brand" })

export default {
  example: figma.code`<ds-avatar initials="${initials}" type="${type}" size="${size}" tone="${tone}" />`,
  imports: ["import { DsAvatar } from './ds/avatar'"],
  id: "avatar",
  metadata: { nestable: true },
}
