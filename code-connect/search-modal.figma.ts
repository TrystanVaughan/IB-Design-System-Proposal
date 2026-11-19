// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=332-3931
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/search-modal.ts
// component=DsSearchModal
import figma from 'figma'
const instance = figma.selectedInstance
const layout = instance.getEnum("Layout", { "Default": "Default", "Split": "Split" })
const state = instance.getEnum("State", { "Recent": "Recent", "Results": "Results", "No results": "No results", "Change scope": "Change scope", "Ask AI": "Ask AI", "Ask AI loading": "Ask AI loading", "Ask AI error": "Ask AI error" })
const breakpoint = instance.getEnum("Breakpoint", { "Desktop": "Desktop", "Mobile": "Mobile" })

export default {
  example: figma.code`<ds-search-modal layout="${layout}" state="${state}" breakpoint="${breakpoint}" />`,
  imports: ["import { DsSearchModal } from './ds/search-modal'"],
  id: "search-modal",
  metadata: { nestable: true },
}
