// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=867-4814
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/popover.ts
// component=DsPopover
import figma from 'figma'
const instance = figma.selectedInstance
const title = instance.getString("Title")
const showFooter = instance.getBoolean("Show footer")
const size = instance.getEnum("Size", { "SM": "SM", "MD": "MD" })

export default {
  example: figma.code`<ds-popover title="${title}" [showFooter]="${showFooter}" size="${size}" />`,
  imports: ["import { DsPopover } from './ds/popover'"],
  id: "popover",
  metadata: { nestable: true },
}
