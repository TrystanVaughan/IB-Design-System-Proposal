// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=332-3931
// source=angular-starter/src/app/ds/search-modal.ts
// component=DsSearchModal
import figma from 'figma'
const instance = figma.selectedInstance
const state = instance.getEnum("State", { "Recent": "Recent", "Results": "Results", "No results": "No results" })
const breakpoint = instance.getEnum("Breakpoint", { "Desktop": "Desktop", "Mobile": "Mobile" })

export default {
  example: figma.code`<ds-search-modal state="${state}" breakpoint="${breakpoint}" />`,
  imports: ["import { DsSearchModal } from './ds/search-modal'"],
  id: "search-modal",
  metadata: { nestable: true },
}
