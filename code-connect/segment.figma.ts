// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=242-3364
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/segment.ts
// component=DsSegment
import figma from 'figma'
const instance = figma.selectedInstance
const selected = instance.getEnum("Selected", { "Off": "Off", "On": "On" })
const label = instance.getString("Label")

export default {
  example: figma.code`<ds-segment selected="${selected}" label="${label}" />`,
  imports: ["import { DsSegment } from './ds/segment'"],
  id: "segment",
  metadata: { nestable: true },
}
