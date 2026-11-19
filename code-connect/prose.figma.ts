// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=506-2950
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/prose.ts
// component=DsProse
import figma from 'figma'
const instance = figma.selectedInstance
const heading = instance.getString("Heading")
const showHeading = instance.getBoolean("Show heading")
const body1 = instance.getString("Body 1")
const body2 = instance.getString("Body 2")
const showSecondParagraph = instance.getBoolean("Show second paragraph")

export default {
  example: figma.code`<ds-prose heading="${heading}" [showHeading]="${showHeading}" body1="${body1}" body2="${body2}" [showSecondParagraph]="${showSecondParagraph}" />`,
  imports: ["import { DsProse } from './ds/prose'"],
  id: "prose",
  metadata: { nestable: true },
}
