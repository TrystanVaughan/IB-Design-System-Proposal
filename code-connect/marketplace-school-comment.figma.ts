// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-5436
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/school-comment.ts
// component=DsMarketplaceSchoolComment
import figma from 'figma'
const instance = figma.selectedInstance
const school = instance.getString("School")
const role = instance.getString("Role")
const comment = instance.getString("Comment")

export default {
  example: figma.code`<ds-marketplace-school-comment school="${school}" role="${role}" comment="${comment}" />`,
  imports: ["import { DsMarketplaceSchoolComment } from './products/marketplace/school-comment'"],
  id: "marketplace-school-comment",
  metadata: { nestable: true },
}
