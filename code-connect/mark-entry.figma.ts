// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=490-2952
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/mark-entry.ts
// component=DsMarkEntry
import figma from 'figma'
const instance = figma.selectedInstance
const label = instance.getString("Label")
const helpText = instance.getString("Help text")
const errorMessage = instance.getString("Error message")
const showOptional = instance.getBoolean("Show optional")
const maxMarks = instance.getString("Max marks")
const mark = instance.getString("Mark")
const value = instance.getEnum("Value", { "Empty": "Empty", "Filled": "Filled" })
const state = instance.getEnum("State", { "Default": "Default", "Focus": "", "Error": "Error", "Disabled": "Disabled" })

export default {
  example: figma.code`<ds-mark-entry label="${label}" helpText="${helpText}" errorMessage="${errorMessage}" [showOptional]="${showOptional}" maxMarks="${maxMarks}" mark="${mark}" value="${value}" ${state ? 'state="' + state + '"' : ''} />`,
  imports: ["import { DsMarkEntry } from './ds/mark-entry'"],
  id: "mark-entry",
  metadata: { nestable: true },
}
