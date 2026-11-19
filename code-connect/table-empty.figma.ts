// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=103-495
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/table-empty.ts
// component=DsTableEmpty
import figma from 'figma'
const instance = figma.selectedInstance
const action = instance.getBoolean("Action")
const title = instance.getString("Title")
const message = instance.getString("Message")

export default {
  example: figma.code`<ds-table-empty [action]="${action}" title="${title}" message="${message}" />`,
  imports: ["import { DsTableEmpty } from './ds/table-empty'"],
  id: "table-empty",
  metadata: { nestable: true },
}
