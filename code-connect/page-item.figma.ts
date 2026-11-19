// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=186-952
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/page-item.ts
// component=DsPageItem
import figma from 'figma'
const instance = figma.selectedInstance
const current = instance.getEnum("Current", { "Off": "Off", "On": "On" })
const label = instance.getString("Label")

export default {
  example: figma.code`<ds-page-item current="${current}" label="${label}" />`,
  imports: ["import { DsPageItem } from './ds/page-item'"],
  id: "page-item",
  metadata: { nestable: true },
}
