// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=241-3417
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/table-note.ts
// component=DsTableNote
import figma from 'figma'
const instance = figma.selectedInstance
const text = instance.getString("Text")

export default {
  example: figma.code`<ds-table-note text="${text}" />`,
  imports: ["import { DsTableNote } from './ds/table-note'"],
  id: "table-note",
  metadata: { nestable: true },
}
