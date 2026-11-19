// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=201-6461
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/category-list.ts
// component=DsCategoryList
import figma from 'figma'
const instance = figma.selectedInstance
const count = instance.getEnum("Count", { "3": "3", "4": "4", "5": "5", "6": "6", "7": "7" })
const current = instance.getEnum("Current", { "None": "None", "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "7": "7" })

export default {
  example: figma.code`<ds-category-list count="${count}" current="${current}" />`,
  imports: ["import { DsCategoryList } from './ds/category-list'"],
  id: "category-list",
  metadata: { nestable: true },
}
