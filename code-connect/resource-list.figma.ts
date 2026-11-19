// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=195-2312
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/resource-list.ts
// component=DsResourceList
import figma from 'figma'
const instance = figma.selectedInstance
const title = instance.getString("Title")

export default {
  example: figma.code`<ds-resource-list title="${title}" />`,
  imports: ["import { DsResourceList } from './ds/resource-list'"],
  id: "resource-list",
  metadata: { nestable: true },
}
