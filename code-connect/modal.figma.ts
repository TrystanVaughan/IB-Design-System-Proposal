// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=332-3620
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/modal.ts
// component=DsModal
import figma from 'figma'
const instance = figma.selectedInstance
const size = instance.getEnum("Size", { "SM": "SM", "MD": "MD", "LG": "LG", "Sheet": "Sheet" })
const title = instance.getString("Title")
const showFooter = instance.getBoolean("Show footer")

export default {
  example: figma.code`<ds-modal size="${size}" title="${title}" [showFooter]="${showFooter}" />`,
  imports: ["import { DsModal } from './ds/modal'"],
  id: "modal",
  metadata: { nestable: true },
}
