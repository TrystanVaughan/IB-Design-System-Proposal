// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=83-312
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/tooltip.ts
// component=DsTooltip
import figma from 'figma'
const instance = figma.selectedInstance
const text = instance.getString("Text")

export default {
  example: figma.code`<ds-tooltip text="${text}" />`,
  imports: ["import { DsTooltip } from './ds/tooltip'"],
  id: "tooltip",
  metadata: { nestable: true },
}
