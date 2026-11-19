// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=230-6755
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/resource-group-card.ts
// component=DsResourceGroupCard
import figma from 'figma'
const instance = figma.selectedInstance
const expanded = instance.getEnum("Expanded", { "No": "No", "Yes": "Yes" })
const showHeader = instance.getBoolean("Show header")
const showDescription = instance.getBoolean("Show description")
const title = instance.getString("Title")
const description = instance.getString("Description")

export default {
  example: figma.code`<ds-resource-group-card expanded="${expanded}" [showHeader]="${showHeader}" [showDescription]="${showDescription}" title="${title}" description="${description}" />`,
  imports: ["import { DsResourceGroupCard } from './ds/resource-group-card'"],
  id: "resource-group-card",
  metadata: { nestable: true },
}
