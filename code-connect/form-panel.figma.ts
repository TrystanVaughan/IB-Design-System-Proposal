// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=274-3415
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/form-panel.ts
// component=DsFormPanel
import figma from 'figma'
const instance = figma.selectedInstance
const title = instance.getString("Title")

export default {
  example: figma.code`<ds-form-panel title="${title}" />`,
  imports: ["import { DsFormPanel } from './ds/form-panel'"],
  id: "form-panel",
  metadata: { nestable: true },
}
