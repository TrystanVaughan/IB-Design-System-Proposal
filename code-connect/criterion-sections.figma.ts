// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=180-1394
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/criterion-sections.ts
// component=DsCriterionSections
import figma from 'figma'
const instance = figma.selectedInstance
const layout = instance.getEnum("Layout", { "Wide": "Wide", "Stacked": "Stacked" })
const expanded = instance.getEnum("Expanded", { "Yes": "Yes", "No": "No" })
const question = instance.getString("Question")
const criterion = instance.getString("Criterion")
const heading1 = instance.getString("Heading 1")
const body1 = instance.getString("Body 1")
const heading2 = instance.getString("Heading 2")
const body2 = instance.getString("Body 2")
const heading3 = instance.getString("Heading 3")
const body3 = instance.getString("Body 3")
const heading4 = instance.getString("Heading 4")
const body4 = instance.getString("Body 4")

export default {
  example: figma.code`<ds-criterion-sections layout="${layout}" expanded="${expanded}" question="${question}" criterion="${criterion}" heading1="${heading1}" body1="${body1}" heading2="${heading2}" body2="${body2}" heading3="${heading3}" body3="${body3}" heading4="${heading4}" body4="${body4}" />`,
  imports: ["import { DsCriterionSections } from './ds/criterion-sections'"],
  id: "criterion-sections",
  metadata: { nestable: true },
}
