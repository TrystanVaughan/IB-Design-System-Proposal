// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=162-1918
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/resource-card.ts
// component=DsResourceCard
import figma from 'figma'
const instance = figma.selectedInstance
const title = instance.getString("Title")
const description = instance.getString("Description")
const showNewTag = instance.getBoolean("Show new tag")
const showTags = instance.getBoolean("Show tags")
const showTypeTag = instance.getBoolean("Show type tag")
const showFileInfo = instance.getBoolean("Show file info")
const fileInfo = instance.getString("File info")

export default {
  example: figma.code`<ds-resource-card title="${title}" description="${description}" [showNewTag]="${showNewTag}" [showTags]="${showTags}" [showTypeTag]="${showTypeTag}" [showFileInfo]="${showFileInfo}" fileInfo="${fileInfo}" />`,
  imports: ["import { DsResourceCard } from './ds/resource-card'"],
  id: "resource-card",
  metadata: { nestable: true },
}
