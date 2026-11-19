// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=81-275
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/table-row.ts
// component=DsTableRow
import figma from 'figma'
const instance = figma.selectedInstance
const row = instance.getEnum("Row", { "Header": "Header", "Body": "Body", "Hover": "", "Selected": "Selected" })

export default {
  example: figma.code`<ds-table-row ${row ? 'row="' + row + '"' : ''} />`,
  imports: ["import { DsTableRow } from './ds/table-row'"],
  id: "table-row",
  metadata: { nestable: true },
}
