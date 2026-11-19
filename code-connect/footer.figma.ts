// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=188-4593
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/footer.ts
// component=DsFooter
import figma from 'figma'
const instance = figma.selectedInstance
const layout = instance.getEnum("Layout", { "Wide": "Wide", "Narrow": "Narrow" })

export default {
  example: figma.code`<ds-footer layout="${layout}" />`,
  imports: ["import { DsFooter } from './ds/footer'"],
  id: "footer",
  metadata: { nestable: true },
}
