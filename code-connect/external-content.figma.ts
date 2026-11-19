// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=332-3547
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/external-content.ts
// component=DsExternalContent
import figma from 'figma'
const instance = figma.selectedInstance
const style = instance.getEnum("Style", { "Link card": "Link card", "Frame": "Frame" })

export default {
  example: figma.code`<ds-external-content style="${style}" />`,
  imports: ["import { DsExternalContent } from './ds/external-content'"],
  id: "external-content",
  metadata: { nestable: true },
}
