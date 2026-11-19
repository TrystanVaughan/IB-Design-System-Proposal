// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=161-816
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/search-field.ts
// component=DsSearchField
import figma from 'figma'
const instance = figma.selectedInstance
const size = instance.getEnum("Size", { "Default": "Default", "Small": "Small" })
const text = instance.getString("Text")
const shortcut = instance.getString("Shortcut")
const showShortcut = instance.getBoolean("Show shortcut")

export default {
  example: figma.code`<ds-search-field size="${size}" text="${text}" shortcut="${shortcut}" [showShortcut]="${showShortcut}" />`,
  imports: ["import { DsSearchField } from './ds/search-field'"],
  id: "search-field",
  metadata: { nestable: true },
}
