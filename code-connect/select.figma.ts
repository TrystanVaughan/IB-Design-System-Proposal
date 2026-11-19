// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=79-503
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/select.ts
// component=DsSelect
import figma from 'figma'
const instance = figma.selectedInstance
const label = instance.getString("Label")
const helpText = instance.getString("Help text")
const errorMessage = instance.getString("Error message")
const showOptional = instance.getBoolean("Show optional")
const value = instance.getEnum("Value", { "Empty": "Empty", "Filled": "Filled" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Focus": "", "Error": "Error", "Disabled": "Disabled", "Read-only": "", "Open": "" })
const showLabel = instance.getBoolean("Show label")
const showHelpText = instance.getBoolean("Show help text")
const size = instance.getEnum("Size", { "Default": "Default", "Small": "Small" })

export default {
  example: figma.code`<ds-select label="${label}" helpText="${helpText}" errorMessage="${errorMessage}" [showOptional]="${showOptional}" value="${value}" ${state ? 'state="' + state + '"' : ''} [showLabel]="${showLabel}" [showHelpText]="${showHelpText}" size="${size}" />`,
  imports: ["import { DsSelect } from './ds/select'"],
  id: "select",
  metadata: { nestable: true },
}
