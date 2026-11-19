// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=159-842
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/accordion.ts
// component=DsAccordion
import figma from 'figma'
const instance = figma.selectedInstance
const open = instance.getEnum("Open", { "Off": "Off", "On": "On" })
const tone = instance.getEnum("Tone", { "Default": "Default", "Muted": "Muted", "Warm": "Warm" })
const title = instance.getString("Title")
const subtitle = instance.getString("Subtitle")
const showSubtitle = instance.getBoolean("Show subtitle")
const body = instance.getString("Body")
const showAction = instance.getBoolean("Show action")

export default {
  example: figma.code`<ds-accordion open="${open}" tone="${tone}" title="${title}" subtitle="${subtitle}" [showSubtitle]="${showSubtitle}" body="${body}" [showAction]="${showAction}" />`,
  imports: ["import { DsAccordion } from './ds/accordion'"],
  id: "accordion",
  metadata: { nestable: true },
}
