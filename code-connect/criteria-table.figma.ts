// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=171-1088
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/criteria-table.ts
// component=DsCriteriaTable
import figma from 'figma'
const instance = figma.selectedInstance
const columns = instance.getEnum("Columns", { "One": "One", "Two": "Two" })
const layout = instance.getEnum("Layout", { "Wide": "Wide", "Stacked": "Stacked" })
const expanded = instance.getEnum("Expanded", { "Yes": "Yes", "No": "No" })
const question = instance.getString("Question")
const criterion = instance.getString("Criterion")
const showClarifications = instance.getBoolean("Show clarifications")

export default {
  example: figma.code`<ds-criteria-table columns="${columns}" layout="${layout}" expanded="${expanded}" question="${question}" criterion="${criterion}" [showClarifications]="${showClarifications}" />`,
  imports: ["import { DsCriteriaTable } from './ds/criteria-table'"],
  id: "criteria-table",
  metadata: { nestable: true },
}
