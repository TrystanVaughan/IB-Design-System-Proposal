// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=191-1121
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/page-link.ts
// component=DsPageLink
import figma from 'figma'
const instance = figma.selectedInstance
const direction = instance.getEnum("Direction", { "Previous": "Previous", "Next": "Next" })
const title = instance.getString("Title")

export default {
  example: figma.code`<ds-page-link direction="${direction}" title="${title}" />`,
  imports: ["import { DsPageLink } from './ds/page-link'"],
  id: "page-link",
  metadata: { nestable: true },
}
