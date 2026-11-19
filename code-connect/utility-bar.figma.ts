// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=178-823
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/utility-bar.ts
// component=DsUtilityBar
import figma from 'figma'
const instance = figma.selectedInstance
const link1 = instance.getString("Link 1")
const link2 = instance.getString("Link 2")
const link3 = instance.getString("Link 3")
const link4 = instance.getString("Link 4")
const link5 = instance.getString("Link 5")

export default {
  example: figma.code`<ds-utility-bar link1="${link1}" link2="${link2}" link3="${link3}" link4="${link4}" link5="${link5}" />`,
  imports: ["import { DsUtilityBar } from './ds/utility-bar'"],
  id: "utility-bar",
  metadata: { nestable: true },
}
