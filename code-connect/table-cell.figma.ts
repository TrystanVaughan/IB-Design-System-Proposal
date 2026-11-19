// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=241-3323
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/table-cell.ts
// component=DsTableCell
import figma from 'figma'
const instance = figma.selectedInstance
const type = instance.getEnum("Type", { "Text": "Text", "Two line": "Two line", "Status": "Status", "Action": "Action", "Empty": "Empty", "Row header": "Row header" })
const align = instance.getEnum("Align", { "Left": "Left", "Right": "Right", "Center": "Center" })
const text = instance.getString("Text")
const heading = instance.getString("Heading")
const primary = instance.getString("Primary")
const secondary = instance.getString("Secondary")

export default {
  example: figma.code`<ds-table-cell type="${type}" align="${align}" text="${text}" heading="${heading}" primary="${primary}" secondary="${secondary}" />`,
  imports: ["import { DsTableCell } from './ds/table-cell'"],
  id: "table-cell",
  metadata: { nestable: true },
}
