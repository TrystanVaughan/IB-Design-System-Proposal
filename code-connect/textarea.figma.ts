// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=79-368
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/textarea.ts
// component=DsTextarea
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

export default {
  example: figma.code`<ds-textarea label="${label}" helpText="${helpText}" errorMessage="${errorMessage}" [showOptional]="${showOptional}" value="${value}" ${state ? 'state="' + state + '"' : ''} placeholder="${placeholder}" enteredText="${enteredText}" />`,
  imports: ["import { DsTextarea } from './ds/textarea'"],
  id: "textarea",
  metadata: { nestable: true },
}
