// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=108-562
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/toolbar.ts
// component=DsToolbar
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { "Default": "Default", "Selection": "Selection" })

export default {
  example: figma.code`<ds-toolbar variant="${variant}" />`,
  imports: ["import { DsToolbar } from './ds/toolbar'"],
  id: "toolbar",
  metadata: { nestable: true },
}
