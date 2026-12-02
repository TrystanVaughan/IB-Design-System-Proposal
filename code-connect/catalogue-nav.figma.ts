// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=774-3662
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/catalogue-nav.ts
// component=DsCatalogueNav
import figma from 'figma'
const instance = figma.selectedInstance
const depth = instance.getEnum("Depth", { "Categories": "Categories", "Items": "Items", "Subitems": "Subitems" })
const eyebrow = instance.getString("Eyebrow")
const showEyebrow = instance.getBoolean("Show eyebrow")

export default {
  example: figma.code`<ds-catalogue-nav depth="${depth}" eyebrow="${eyebrow}" [showEyebrow]="${showEyebrow}" />`,
  imports: ["import { DsCatalogueNav } from './ds/catalogue-nav'"],
  id: "catalogue-nav",
  metadata: { nestable: true },
}
