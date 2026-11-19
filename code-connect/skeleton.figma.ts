// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=161-828
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/skeleton.ts
// component=DsSkeleton
import figma from 'figma'
const instance = figma.selectedInstance
const shape = instance.getEnum("Shape", { "Line": "Line", "Block": "Block", "Card": "Card" })

export default {
  example: figma.code`<ds-skeleton shape="${shape}" />`,
  imports: ["import { DsSkeleton } from './ds/skeleton'"],
  id: "skeleton",
  metadata: { nestable: true },
}
