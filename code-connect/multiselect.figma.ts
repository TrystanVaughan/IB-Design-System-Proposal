// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=857-4804
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/multiselect.ts
// component=DsMultiselect
import figma from 'figma'
const instance = figma.selectedInstance
const label = instance.getString("Label")
const helpText = instance.getString("Help text")
const errorMessage = instance.getString("Error message")
const showOptional = instance.getBoolean("Show optional")
const value = instance.getEnum("Value", { "Empty": "Empty", "Filled": "Filled" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Focus": "", "Error": "Error", "Disabled": "Disabled", "Read-only": "Read-only", "Open": "" })

export default {
  example: figma.code`<ds-multiselect label="${label}" helpText="${helpText}" errorMessage="${errorMessage}" [showOptional]="${showOptional}" value="${value}" ${state ? 'state="' + state + '"' : ''} />`,
  imports: ["import { DsMultiselect } from './ds/multiselect'"],
  id: "multiselect",
  metadata: { nestable: true },
}
