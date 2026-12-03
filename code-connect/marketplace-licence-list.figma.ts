// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-5339
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/licence-list.ts
// component=DsMarketplaceLicenceList
import figma from 'figma'
const instance = figma.selectedInstance


export default {
  example: figma.code`<ds-marketplace-licence-list />`,
  imports: ["import { DsMarketplaceLicenceList } from './products/marketplace/licence-list'"],
  id: "marketplace-licence-list",
  metadata: { nestable: true },
}
