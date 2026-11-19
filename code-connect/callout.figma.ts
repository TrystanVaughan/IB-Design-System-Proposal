// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=193-1134
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/callout.ts
// component=DsCallout
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { "Key point": "Key point", "Example": "Example", "Definition": "Definition", "Caution": "Caution" })
const body = instance.getString("Body")
const showIcon = instance.getBoolean("Show icon")

export default {
  example: figma.code`<ds-callout variant="${variant}" body="${body}" [showIcon]="${showIcon}" />`,
  imports: ["import { DsCallout } from './ds/callout'"],
  id: "callout",
  metadata: { nestable: true },
}
