// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=160-757
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/course-card.ts
// component=DsCourseCard
import figma from 'figma'
const instance = figma.selectedInstance
const state = instance.getEnum("State", { "Default": "Default", "Hover": "", "Selected": "Selected", "Focus": "" })
const title = instance.getString("Title")
const meta = instance.getString("Meta")
const showProgress = instance.getBoolean("Show progress")
const showAction = instance.getBoolean("Show action")

export default {
  example: figma.code`<ds-course-card ${state ? 'state="' + state + '"' : ''} title="${title}" meta="${meta}" [showProgress]="${showProgress}" [showAction]="${showAction}" />`,
  imports: ["import { DsCourseCard } from './ds/course-card'"],
  id: "course-card",
  metadata: { nestable: true },
}
