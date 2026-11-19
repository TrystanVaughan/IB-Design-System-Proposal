// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=189-1096
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/table-of-contents.ts
// component=DsTableOfContents
import figma from 'figma'
const instance = figma.selectedInstance
const layout = instance.getEnum("Layout", { "Sidebar": "Sidebar", "Inline": "Inline" })
const expanded = instance.getEnum("Expanded", { "Yes": "Yes", "No": "No" })
const heading = instance.getString("Heading")

export default {
  example: figma.code`<ds-table-of-contents layout="${layout}" expanded="${expanded}" heading="${heading}" />`,
  imports: ["import { DsTableOfContents } from './ds/table-of-contents'"],
  id: "table-of-contents",
  metadata: { nestable: true },
}
