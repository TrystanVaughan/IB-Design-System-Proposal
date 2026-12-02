// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=857-4448
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/combobox.ts
// component=DsCombobox
import figma from 'figma'
const instance = figma.selectedInstance
const label = instance.getString("Label")
const helpText = instance.getString("Help text")
const errorMessage = instance.getString("Error message")
const showOptional = instance.getBoolean("Show optional")
const value = instance.getEnum("Value", { "Empty": "Empty", "Filled": "Filled", "Typing": "Typing" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Focus": "Focus", "Error": "Error", "Disabled": "Disabled", "Read-only": "Read-only", "Open": "" })
const size = instance.getEnum("Size", { "Default": "Default", "Small": "Small" })

export default {
  example: figma.code`<ds-combobox label="${label}" helpText="${helpText}" errorMessage="${errorMessage}" [showOptional]="${showOptional}" value="${value}" ${state ? 'state="' + state + '"' : ''} size="${size}" />`,
  imports: ["import { DsCombobox } from './ds/combobox'"],
  id: "combobox",
  metadata: { nestable: true },
}
