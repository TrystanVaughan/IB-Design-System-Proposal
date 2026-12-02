// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=864-4600
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/divider.ts
// component=DsDivider
import figma from 'figma'
const instance = figma.selectedInstance
const orientation = instance.getEnum("Orientation", { "Horizontal": "Horizontal", "Vertical": "Vertical" })
const strength = instance.getEnum("Strength", { "Soft": "Soft", "Default": "Default" })

export default {
  example: figma.code`<ds-divider orientation="${orientation}" strength="${strength}" />`,
  imports: ["import { DsDivider } from './ds/divider'"],
  id: "divider",
  metadata: { nestable: true },
}
