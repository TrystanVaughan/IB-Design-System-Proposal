// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=79-253
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/text-input.ts
// component=DsTextInput
import figma from 'figma'
const instance = figma.selectedInstance
const label = instance.getString("Label")
const helpText = instance.getString("Help text")
const errorMessage = instance.getString("Error message")
const showOptional = instance.getBoolean("Show optional")
const value = instance.getEnum("Value", { "Empty": "Empty", "Filled": "Filled" })
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Focus": "", "Error": "Error", "Disabled": "Disabled", "Read-only": "Read-only" })
const placeholder = instance.getString("Placeholder")
const enteredText = instance.getString("Entered text")
const size = instance.getEnum("Size", { "Default": "Default", "Small": "Small" })
const showLeadingIcon = instance.getBoolean("Show leading icon")
const showTrailingIcon = instance.getBoolean("Show trailing icon")

export default {
  example: figma.code`<ds-text-input label="${label}" helpText="${helpText}" errorMessage="${errorMessage}" [showOptional]="${showOptional}" value="${value}" ${state ? 'state="' + state + '"' : ''} placeholder="${placeholder}" enteredText="${enteredText}" size="${size}" [showLeadingIcon]="${showLeadingIcon}" [showTrailingIcon]="${showTrailingIcon}" />`,
  imports: ["import { DsTextInput } from './ds/text-input'"],
  id: "text-input",
  metadata: { nestable: true },
}
