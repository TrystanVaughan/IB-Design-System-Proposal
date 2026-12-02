// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=109-740
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/page-shell.ts
// component=DsPageShell
import figma from 'figma'
const instance = figma.selectedInstance
const layout = instance.getEnum("Layout", { "App": "App", "App split": "App split", "Site": "Site", "Article": "Article" })
const breakpoint = instance.getEnum("Breakpoint", { "Desktop": "Desktop", "Tablet": "Tablet", "Mobile": "Mobile" })

export default {
  example: figma.code`<ds-page-shell layout="${layout}" breakpoint="${breakpoint}" />`,
  imports: ["import { DsPageShell } from './ds/page-shell'"],
  id: "page-shell",
  metadata: { nestable: true },
}
