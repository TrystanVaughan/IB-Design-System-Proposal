// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=183-975
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/record-card.ts
// component=DsRecordCard
import figma from 'figma'
const instance = figma.selectedInstance
const state = instance.getEnum("State", { "Default": "Default", "Selected": "Selected" })
const title = instance.getString("Title")
const label1 = instance.getString("Label 1")
const value1 = instance.getString("Value 1")
const label2 = instance.getString("Label 2")
const value2 = instance.getString("Value 2")
const label3 = instance.getString("Label 3")
const value3 = instance.getString("Value 3")

export default {
  example: figma.code`<ds-record-card state="${state}" title="${title}" label1="${label1}" value1="${value1}" label2="${label2}" value2="${value2}" label3="${label3}" value3="${value3}" />`,
  imports: ["import { DsRecordCard } from './ds/record-card'"],
  id: "record-card",
  metadata: { nestable: true },
}
