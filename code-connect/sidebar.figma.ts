// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=108-604
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/sidebar.ts
// component=DsSidebar
import figma from 'figma'
const instance = figma.selectedInstance
const showItem3 = instance.getBoolean("Show item 3")
const showItem4 = instance.getBoolean("Show item 4")
const showItem5 = instance.getBoolean("Show item 5")
const showSpacer = instance.getBoolean("Show spacer")
const showFooterItem = instance.getBoolean("Show footer item")

export default {
  example: figma.code`<ds-sidebar [showItem3]="${showItem3}" [showItem4]="${showItem4}" [showItem5]="${showItem5}" [showSpacer]="${showSpacer}" [showFooterItem]="${showFooterItem}" />`,
  imports: ["import { DsSidebar } from './ds/sidebar'"],
  id: "sidebar",
  metadata: { nestable: true },
}
