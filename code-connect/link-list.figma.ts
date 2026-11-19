// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=206-3556
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/link-list.ts
// component=DsLinkList
import figma from 'figma'
const instance = figma.selectedInstance
const rows = instance.getEnum("Rows", { "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "7": "7", "8": "8", "9": "9", "10": "10" })

export default {
  example: figma.code`<ds-link-list rows="${rows}" />`,
  imports: ["import { DsLinkList } from './ds/link-list'"],
  id: "link-list",
  metadata: { nestable: true },
}
