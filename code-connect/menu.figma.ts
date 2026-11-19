// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=342-2912
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/menu.ts
// component=DsMenu
import figma from 'figma'
const instance = figma.selectedInstance
const kind = instance.getEnum("Kind", { "Actions": "Actions", "Selectable": "Selectable" })

export default {
  example: figma.code`<ds-menu kind="${kind}" />`,
  imports: ["import { DsMenu } from './ds/menu'"],
  id: "menu",
  metadata: { nestable: true },
}
