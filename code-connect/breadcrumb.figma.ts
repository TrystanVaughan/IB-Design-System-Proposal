// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=161-761
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/breadcrumb.ts
// component=DsBreadcrumb
import figma from 'figma'
const instance = figma.selectedInstance
const levels = instance.getEnum("Levels", { "2": "2", "3": "3", "4": "4", "Collapsed": "Collapsed" })
const currentPage = instance.getString("Current page")

export default {
  example: figma.code`<ds-breadcrumb levels="${levels}" currentPage="${currentPage}" />`,
  imports: ["import { DsBreadcrumb } from './ds/breadcrumb'"],
  id: "breadcrumb",
  metadata: { nestable: true },
}
