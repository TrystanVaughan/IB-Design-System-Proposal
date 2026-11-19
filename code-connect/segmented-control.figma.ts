// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=242-3493
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/segmented-control.ts
// component=DsSegmentedControl
import figma from 'figma'
const instance = figma.selectedInstance
const options = instance.getEnum("Options", { "2": "2", "3": "3", "4": "4" })

export default {
  example: figma.code`<ds-segmented-control options="${options}" />`,
  imports: ["import { DsSegmentedControl } from './ds/segmented-control'"],
  id: "segmented-control",
  metadata: { nestable: true },
}
