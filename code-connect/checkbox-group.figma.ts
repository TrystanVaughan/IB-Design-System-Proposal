// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=274-3414
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/checkbox-group.ts
// component=DsCheckboxGroup
import figma from 'figma'
const instance = figma.selectedInstance
const state = instance.getEnum("State", { "Default": "Default", "Error": "Error" })

export default {
  example: figma.code`<ds-checkbox-group state="${state}" />`,
  imports: ["import { DsCheckboxGroup } from './ds/checkbox-group'"],
  id: "checkbox-group",
  metadata: { nestable: true },
}
