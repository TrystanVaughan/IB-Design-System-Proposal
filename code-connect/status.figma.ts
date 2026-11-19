// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=241-3236
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/status.ts
// component=DsStatus
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { "Neutral": "Neutral", "Info": "Info", "Success": "Success", "Warning": "Warning", "Error": "Error" })
const label = instance.getString("Label")

export default {
  example: figma.code`<ds-status variant="${variant}" label="${label}" />`,
  imports: ["import { DsStatus } from './ds/status'"],
  id: "status",
  metadata: { nestable: true },
}
