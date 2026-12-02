// url=https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/IB-Design-System-Proposal?node-id=115-656
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/app-header.ts
// component=DsAppHeader
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum("Variant", { "Educator": "Educator", "Assessment": "Assessment", "Programme": "Programme" })
const productName = instance.getString("Product name")
const menuButton = instance.getBoolean("Menu button")
const showUserName = instance.getBoolean("Show user name")
const showUtilityBar = instance.getBoolean("Show utility bar")
const showSectionTabs = instance.getBoolean("Show section tabs")
const nameOpensMenu = instance.getBoolean("Name opens menu")
const showChevron = instance.getBoolean("Show chevron")
const nameState = instance.getEnum("Name state", { "Default": "Default", "Hover": "", "Open": "Open", "Focus": "" })

export default {
  example: figma.code`<ds-app-header variant="${variant}" productName="${productName}" [menuButton]="${menuButton}" [showUserName]="${showUserName}" [showUtilityBar]="${showUtilityBar}" [showSectionTabs]="${showSectionTabs}" [nameOpensMenu]="${nameOpensMenu}" [showChevron]="${showChevron}" ${nameState ? 'nameState="' + nameState + '"' : ''} />`,
  imports: ["import { DsAppHeader } from './ds/app-header'"],
  id: "app-header",
  metadata: { nestable: true },
}
