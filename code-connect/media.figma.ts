// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=332-3514
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/media.ts
// component=DsMedia
import figma from 'figma'
const instance = figma.selectedInstance
const type = instance.getEnum("Type", { "Image": "Image", "Video": "Video" })
const aspect = instance.getEnum("Aspect", { "16:9": "16:9", "4:3": "4:3", "1:1": "1:1" })
const caption = instance.getString("Caption")
const showCaption = instance.getBoolean("Show caption")
const credit = instance.getString("Credit")
const showCredit = instance.getBoolean("Show credit")

export default {
  example: figma.code`<ds-media type="${type}" aspect="${aspect}" caption="${caption}" [showCaption]="${showCaption}" credit="${credit}" [showCredit]="${showCredit}" />`,
  imports: ["import { DsMedia } from './ds/media'"],
  id: "media",
  metadata: { nestable: true },
}
