// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=196-1824
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/mega-menu.ts
// component=DsMegaMenu
import figma from 'figma'
const instance = figma.selectedInstance
const layout = instance.getEnum("Layout", { "Wide": "Wide", "Medium": "Medium", "Narrow": "Narrow", "Narrow open": "Narrow open" })
const showList1 = instance.getBoolean("Show list 1")
const showList2 = instance.getBoolean("Show list 2")
const showList3 = instance.getBoolean("Show list 3")
const showTopResources = instance.getBoolean("Show top resources")
const showProgrammeSwitcher = instance.getBoolean("Show programme switcher")
const menuTitle = instance.getString("Menu title")
const categoryTitle = instance.getString("Category title")

export default {
  example: figma.code`<ds-mega-menu layout="${layout}" [showList1]="${showList1}" [showList2]="${showList2}" [showList3]="${showList3}" [showTopResources]="${showTopResources}" [showProgrammeSwitcher]="${showProgrammeSwitcher}" menuTitle="${menuTitle}" categoryTitle="${categoryTitle}" />`,
  imports: ["import { DsMegaMenu } from './ds/mega-menu'"],
  id: "mega-menu",
  metadata: { nestable: true },
}
