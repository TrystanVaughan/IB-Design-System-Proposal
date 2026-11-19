// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=186-1068
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/pagination.ts
// component=DsPagination
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { "Compact": "Compact", "Pages": "Pages", "Document": "Document" })
const position = instance.getEnum("Position", { "Start": "Start", "Middle": "Middle", "End": "End" })
const summary = instance.getString("Summary")
const showPageSize = instance.getBoolean("Show page size")

export default {
  example: figma.code`<ds-pagination variant="${variant}" position="${position}" summary="${summary}" [showPageSize]="${showPageSize}" />`,
  imports: ["import { DsPagination } from './ds/pagination'"],
  id: "pagination",
  metadata: { nestable: true },
}
