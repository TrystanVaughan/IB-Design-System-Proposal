// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=274-3476
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/page-header.ts
// component=DsPageHeader
import figma from 'figma'
const instance = figma.selectedInstance
const showBreadcrumb = instance.getBoolean("Show breadcrumb")
const showStatusTag = instance.getBoolean("Show status tag")
const showLastReviewed = instance.getBoolean("Show last reviewed")
const showIntro = instance.getBoolean("Show intro")
const showSecondaryAction = instance.getBoolean("Show secondary action")
const showAction = instance.getBoolean("Show action")
const showActions = instance.getBoolean("Show actions")
const title = instance.getString("Title")
const intro = instance.getString("Intro")

export default {
  example: figma.code`<ds-page-header [showBreadcrumb]="${showBreadcrumb}" [showStatusTag]="${showStatusTag}" [showLastReviewed]="${showLastReviewed}" [showIntro]="${showIntro}" [showSecondaryAction]="${showSecondaryAction}" [showAction]="${showAction}" [showActions]="${showActions}" title="${title}" intro="${intro}" />`,
  imports: ["import { DsPageHeader } from './ds/page-header'"],
  id: "page-header",
  metadata: { nestable: true },
}
