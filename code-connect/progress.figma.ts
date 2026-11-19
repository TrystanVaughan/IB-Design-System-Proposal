// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=106-596
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/progress.ts
// component=DsProgress
import figma from 'figma'
const instance = figma.selectedInstance
const value = instance.getEnum("Value", { "0": "0", "25": "25", "33": "33", "50": "50", "67": "67", "75": "75", "100": "100" })
const status = instance.getEnum("Status", { "Default": "Default", "Success": "Success" })
const label = instance.getString("Label")
const showValue = instance.getBoolean("Show value")

export default {
  example: figma.code`<ds-progress value="${value}" status="${status}" label="${label}" [showValue]="${showValue}" />`,
  imports: ["import { DsProgress } from './ds/progress'"],
  id: "progress",
  metadata: { nestable: true },
}
