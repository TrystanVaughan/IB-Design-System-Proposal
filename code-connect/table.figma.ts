// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=460-3003
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/table.ts
// component=DsTable
import figma from 'figma'
const instance = figma.selectedInstance
const state = instance.getEnum("State", { "Default": "Default", "Empty": "Empty" })

export default {
  example: figma.code`<ds-table state="${state}" />`,
  imports: ["import { DsTable } from './ds/table'"],
  id: "table",
  metadata: { nestable: true },
}
