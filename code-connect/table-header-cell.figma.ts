// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=103-494
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/table-header-cell.ts
// component=DsTableHeaderCell
import figma from 'figma'
const instance = figma.selectedInstance
const sort = instance.getEnum("Sort", { "None": "None", "Ascending": "Ascending", "Descending": "Descending" })
const align = instance.getEnum("Align", { "Left": "Left", "Right": "Right", "Center": "Center" })
const label = instance.getString("Label")
const showSortIcon = instance.getBoolean("Show sort icon")

export default {
  example: figma.code`<ds-table-header-cell sort="${sort}" align="${align}" label="${label}" [showSortIcon]="${showSortIcon}" />`,
  imports: ["import { DsTableHeaderCell } from './ds/table-header-cell'"],
  id: "table-header-cell",
  metadata: { nestable: true },
}
