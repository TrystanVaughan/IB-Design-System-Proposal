// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=186-1087
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/account-menu.ts
// component=DsAccountMenu
import figma from 'figma'
const instance = figma.selectedInstance


export default {
  example: figma.code`<ds-account-menu  />`,
  imports: ["import { DsAccountMenu } from './ds/account-menu'"],
  id: "account-menu",
  metadata: { nestable: true },
}
