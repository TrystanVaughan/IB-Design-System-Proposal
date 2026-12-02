// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=108-603
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/nav-item.ts
// component=DsNavItem
import figma from 'figma'
const instance = figma.selectedInstance
const style = instance.getEnum("Style", { "Bar": "Bar", "Pill": "Pill", "Menu": "Menu", "Compact": "Compact", "Category": "Category" })
const label = instance.getString("Label")
const showCount = instance.getBoolean("Show count")
const count = instance.getString("Count")
const showChevron = instance.getBoolean("Show chevron")
const showIcon = instance.getBoolean("Show icon")

export default {
  example: figma.code`<ds-nav-item style="${style}" label="${label}" [showCount]="${showCount}" count="${count}" [showChevron]="${showChevron}" [showIcon]="${showIcon}" />`,
  imports: ["import { DsNavItem } from './ds/nav-item'"],
  id: "nav-item",
  metadata: { nestable: true },
}
