// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=867-4650
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/drawer.ts
// component=DsDrawer
import figma from 'figma'
const instance = figma.selectedInstance
const title = instance.getString("Title")
const showFooter = instance.getBoolean("Show footer")
const side = instance.getEnum("Side", { "Right": "Right", "Left": "Left" })
const size = instance.getEnum("Size", { "SM": "SM", "MD": "MD" })

export default {
  example: figma.code`<ds-drawer title="${title}" [showFooter]="${showFooter}" side="${side}" size="${size}" />`,
  imports: ["import { DsDrawer } from './ds/drawer'"],
  id: "drawer",
  metadata: { nestable: true },
}
