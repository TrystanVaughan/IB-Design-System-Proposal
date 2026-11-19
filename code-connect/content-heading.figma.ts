// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=647-2983
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/content-heading.ts
// component=DsContentHeading
import figma from 'figma'
const instance = figma.selectedInstance
const title = instance.getString("Title")
const showAction = instance.getBoolean("Show action")
const breakpoint = instance.getEnum("Breakpoint", { "Desktop": "Desktop", "Mobile": "Mobile" })

export default {
  example: figma.code`<ds-content-heading title="${title}" [showAction]="${showAction}" breakpoint="${breakpoint}" />`,
  imports: ["import { DsContentHeading } from './ds/content-heading'"],
  id: "content-heading",
  metadata: { nestable: true },
}
