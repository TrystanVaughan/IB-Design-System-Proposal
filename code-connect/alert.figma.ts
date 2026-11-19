// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=83-264
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/alert.ts
// component=DsAlert
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { "Info": "Info", "Success": "Success", "Warning": "Warning", "Error": "Error" })
const message = instance.getString("Message")
const dismissible = instance.getBoolean("Dismissible")
const action = instance.getBoolean("Action")

export default {
  example: figma.code`<ds-alert variant="${variant}" message="${message}" [dismissible]="${dismissible}" [action]="${action}" />`,
  imports: ["import { DsAlert } from './ds/alert'"],
  id: "alert",
  metadata: { nestable: true },
}
