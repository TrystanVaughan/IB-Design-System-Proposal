// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=99-762
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/badge-link.ts
// component=DsBadgeLink
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { "Neutral": "Neutral", "Info": "Info", "Success": "Success", "Warning": "Warning", "Error": "Error", "PYP": "PYP", "MYP": "MYP", "DP": "DP", "CP": "CP" })
const leadingIcon = instance.getBoolean("Leading icon")
const trailingIcon = instance.getBoolean("Trailing icon")

export default {
  example: figma.code`<ds-badge-link variant="${variant}" [leadingIcon]="${leadingIcon}" [trailingIcon]="${trailingIcon}" />`,
  imports: ["import { DsBadgeLink } from './ds/badge-link'"],
  id: "badge-link",
  metadata: { nestable: true },
}
