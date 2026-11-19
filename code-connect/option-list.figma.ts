// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=103-441
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/option-list.ts
// component=DsOptionList
import figma from 'figma'
const instance = figma.selectedInstance


export default {
  example: figma.code`<ds-option-list  />`,
  imports: ["import { DsOptionList } from './ds/option-list'"],
  id: "option-list",
  metadata: { nestable: true },
}
