// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=83-307
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/dialog.ts
// component=DsDialog
import figma from 'figma'
const instance = figma.selectedInstance
const type = instance.getEnum("Type", { "Default": "Default", "Destructive": "Destructive" })

export default {
  example: figma.code`<ds-dialog type="${type}" />`,
  imports: ["import { DsDialog } from './ds/dialog'"],
  id: "dialog",
  metadata: { nestable: true },
}
