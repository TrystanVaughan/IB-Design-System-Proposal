// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=301-3464
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/file-attachment-row.ts
// component=DsFileAttachmentRow
import figma from 'figma'
const instance = figma.selectedInstance
const state = instance.getEnum("State", { "Default": "Default", "Error": "Error" })
const fileName = instance.getString("File name")

export default {
  example: figma.code`<ds-file-attachment-row state="${state}" fileName="${fileName}" />`,
  imports: ["import { DsFileAttachmentRow } from './ds/file-attachment-row'"],
  id: "file-attachment-row",
  metadata: { nestable: true },
}
