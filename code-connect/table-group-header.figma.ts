// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=241-3370
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/table-group-header.ts
// component=DsTableGroupHeader
import figma from 'figma'
const instance = figma.selectedInstance
const label = instance.getString("Label")

export default {
  example: figma.code`<ds-table-group-header label="${label}" />`,
  imports: ["import { DsTableGroupHeader } from './ds/table-group-header'"],
  id: "table-group-header",
  metadata: { nestable: true },
}
