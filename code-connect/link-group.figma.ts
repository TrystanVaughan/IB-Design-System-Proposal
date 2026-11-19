// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=195-1318
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/link-group.ts
// component=DsLinkGroup
import figma from 'figma'
const instance = figma.selectedInstance
const links = instance.getEnum("Links", { "3": "3", "4": "4", "5": "5", "6": "6", "7": "7", "8": "8", "9": "9", "10": "10" })
const heading = instance.getEnum("Heading", { "Yes": "Yes", "No": "No" })
const headingText = instance.getString("Heading text")

export default {
  example: figma.code`<ds-link-group links="${links}" heading="${heading}" headingText="${headingText}" />`,
  imports: ["import { DsLinkGroup } from './ds/link-group'"],
  id: "link-group",
  metadata: { nestable: true },
}
