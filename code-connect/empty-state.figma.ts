// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=297-6631
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/empty-state.ts
// component=DsEmptyState
import figma from 'figma'
const instance = figma.selectedInstance
const title = instance.getString("Title")
const body = instance.getString("Body")
const showIcon = instance.getBoolean("Show icon")
const showAction = instance.getBoolean("Show action")
const actionLabel = instance.getString("Action label")

export default {
  example: figma.code`<ds-empty-state title="${title}" body="${body}" [showIcon]="${showIcon}" [showAction]="${showAction}" actionLabel="${actionLabel}" />`,
  imports: ["import { DsEmptyState } from './ds/empty-state'"],
  id: "empty-state",
  metadata: { nestable: true },
}
