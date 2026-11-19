// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=340-2831
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/resource-preview.ts
// component=DsResourcePreview
import figma from 'figma'
const instance = figma.selectedInstance
const kind = instance.getEnum("Kind", { "Document page": "Document page", "Text excerpt": "Text excerpt", "No preview": "No preview" })

export default {
  example: figma.code`<ds-resource-preview kind="${kind}" />`,
  imports: ["import { DsResourcePreview } from './ds/resource-preview'"],
  id: "resource-preview",
  metadata: { nestable: true },
}
