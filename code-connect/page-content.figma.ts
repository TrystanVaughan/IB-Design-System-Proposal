// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=297-6618
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/page-content.ts
// component=DsPageContent
import figma from 'figma'
const instance = figma.selectedInstance
const width = instance.getEnum("Width", { "Reading": "Reading", "Wide": "Wide" })
const breakpoint = instance.getEnum("Breakpoint", { "Desktop": "Desktop", "Mobile": "Mobile" })

export default {
  example: figma.code`<ds-page-content width="${width}" breakpoint="${breakpoint}" />`,
  imports: ["import { DsPageContent } from './ds/page-content'"],
  id: "page-content",
  metadata: { nestable: true },
}
