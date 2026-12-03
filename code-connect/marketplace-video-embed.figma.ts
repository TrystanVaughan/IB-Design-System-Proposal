// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=935-1121
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/products/marketplace/video-embed.ts
// component=DsMarketplaceVideoEmbed
import figma from 'figma'
const instance = figma.selectedInstance
const state = instance.getEnum("State", { "Before play": "Before play", "Player loaded": "Player loaded" })
const width = instance.getEnum("Width", { "Wide": "Wide", "Narrow": "Narrow" })

export default {
  example: figma.code`<ds-marketplace-video-embed state="${state}" width="${width}" />`,
  imports: ["import { DsMarketplaceVideoEmbed } from './products/marketplace/video-embed'"],
  id: "marketplace-video-embed",
  metadata: { nestable: true },
}
