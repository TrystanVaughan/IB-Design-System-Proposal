// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=106-531
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/stat.ts
// component=DsStat
import figma from 'figma'
const instance = figma.selectedInstance
const trend = instance.getEnum("Trend", { "None": "None", "Up": "Up", "Down": "Down" })
const label = instance.getString("Label")
const value = instance.getString("Value")

export default {
  example: figma.code`<ds-stat trend="${trend}" label="${label}" value="${value}" />`,
  imports: ["import { DsStat } from './ds/stat'"],
  id: "stat",
  metadata: { nestable: true },
}
