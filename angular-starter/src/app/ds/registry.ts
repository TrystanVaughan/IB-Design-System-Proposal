// Generated. Figma component name -> Angular component, used by the IA renderer.
import type { Type } from '@angular/core';
import { DsButton } from './button';
import { DsIconButton } from './icon-button';
import { DsTextInput } from './text-input';
import { DsTextarea } from './textarea';
import { DsMarkEntry } from './mark-entry';
import { DsCheckbox } from './checkbox';
import { DsRadio } from './radio';
import { DsSwitch } from './switch';
import { DsBadge } from './badge';
import { DsProgress } from './progress';
import { DsSkeleton } from './skeleton';
import { DsCard } from './card';
import { DsAccordion } from './accordion';
import { DsBreadcrumb } from './breadcrumb';
import { DsSelect } from './select';
import { DsTab } from './tab';
import { DsPagination } from './pagination';
import { DsDialog } from './dialog';
import { DsModal } from './modal';
import { DsAlert } from './alert';
import { DsLink } from './link';
import { DsTooltip } from './tooltip';
import { DsStatus } from './status';
import { DsCallout } from './callout';
import { DsStat } from './stat';
import { DsEmptyState } from './empty-state';
import { DsProse } from './prose';
import { DsSectionHeading } from './section-heading';
import { DsSearchField } from './search-field';
import { DsNavItem } from './nav-item';
import { DsHomeLink } from './home-link';
import { DsCatalogueNav } from './catalogue-nav';
import { DsNumberStepper } from './number-stepper';
import { DsStepIndicator } from './step-indicator';
import { DsSegmentedControl } from './segmented-control';
import { DsOption } from './option';
import { DsMenuItem } from './menu-item';
import { DsTocItem } from './toc-item';
import { DsTableNote } from './table-note';
import { DsErrorSummary } from './error-summary';
import { DsFileAttachmentRow } from './file-attachment-row';
import { DsRadioGroup } from './radio-group';
import { DsCheckboxGroup } from './checkbox-group';
import { DsDateInput } from './date-input';
import { DsClarifications } from './clarifications';
import { DsBadgeLink } from './badge-link';
import { DsRecordCard } from './record-card';
import { DsNavCard } from './nav-card';
import { DsCourseCard } from './course-card';
import { DsResourceCard } from './resource-card';
import { DsMenuLink } from './menu-link';
import { DsLinkList } from './link-list';
import { DsLinkGroup } from './link-group';
import { DsCategoryList } from './category-list';
import { DsTableHeaderCell } from './table-header-cell';
import { DsUtilityBar } from './utility-bar';
import { DsToolbar } from './toolbar';
import { DsMenu } from './menu';
import { DsOptionList } from './option-list';
import { DsSummaryList } from './summary-list';
import { DsTableOfContents } from './table-of-contents';
import { DsPageHeader } from './page-header';
import { DsFooter } from './footer';
import { DsSidebar } from './sidebar';
import { DsAppHeader } from './app-header';
import { DsTag } from './tag';
import { DsCombobox } from './combobox';
import { DsMultiselect } from './multiselect';
import { DsAvatar } from './avatar';
import { DsDivider } from './divider';
import { DsToast } from './toast';
import { DsDrawer } from './drawer';
import { DsPopover } from './popover';
import { DsSegment } from './segment';
import { DsFormPanel } from './form-panel';
import { DsTable } from './table';
import { DsTableRow } from './table-row';
import { DsTableCell } from './table-cell';
import { DsTableGroupHeader } from './table-group-header';
import { DsTableEmpty } from './table-empty';
import { DsPageItem } from './page-item';
import { DsPageLink } from './page-link';
import { DsAccountMenu } from './account-menu';
import { DsResourceList } from './resource-list';
import { DsMedia } from './media';
import { DsExternalContent } from './external-content';
import { DsResourcePreview } from './resource-preview';
import { DsSearchModal } from './search-modal';
import { DsContentHeading } from './content-heading';
import { DsPspCard } from './psp-card';
import { DsResourceGroupCard } from './resource-group-card';
import { DsCriteriaTable } from './criteria-table';
import { DsCriterionSections } from './criterion-sections';
import { DsPageContent } from './page-content';
import { DsPageShell } from './page-shell';
import { DsMegaMenu } from './mega-menu';

export interface DsEntry { type: Type<unknown>; inputs: Record<string, string> }

/** Figma component name -> component class and Figma property name -> @Input() name. */
export const DS_COMPONENTS: Record<string, DsEntry> = {
  "Button": { type: DsButton, inputs: {"Variant": "variant", "Size": "size", "State": "state", "Label": "label", "Leading icon": "leadingIcon", "Trailing icon": "trailingIcon"} },
  "Icon button": { type: DsIconButton, inputs: {"Variant": "variant", "Size": "size", "State": "state"} },
  "Text input": { type: DsTextInput, inputs: {"Label": "label", "Help text": "helpText", "Error message": "errorMessage", "Show optional": "showOptional", "Value": "value", "State": "state", "Placeholder": "placeholder", "Entered text": "enteredText", "Size": "size", "Show leading icon": "showLeadingIcon", "Show trailing icon": "showTrailingIcon"} },
  "Textarea": { type: DsTextarea, inputs: {"Label": "label", "Help text": "helpText", "Error message": "errorMessage", "Show optional": "showOptional", "Value": "value", "State": "state", "Placeholder": "placeholder", "Entered text": "enteredText"} },
  "Mark entry": { type: DsMarkEntry, inputs: {"Label": "label", "Help text": "helpText", "Error message": "errorMessage", "Show optional": "showOptional", "Max marks": "maxMarks", "Mark": "mark", "Value": "value", "State": "state"} },
  "Checkbox": { type: DsCheckbox, inputs: {"Checked": "checked", "State": "state", "Label": "label"} },
  "Radio": { type: DsRadio, inputs: {"Selected": "selected", "State": "state", "Label": "label"} },
  "Switch": { type: DsSwitch, inputs: {"On": "on", "State": "state", "Label": "label"} },
  "Badge": { type: DsBadge, inputs: {"Variant": "variant", "Leading icon": "leadingIcon", "Trailing icon": "trailingIcon"} },
  "Progress": { type: DsProgress, inputs: {"Value": "value", "Status": "status", "Label": "label", "Show value": "showValue"} },
  "Skeleton": { type: DsSkeleton, inputs: {"Shape": "shape"} },
  "Card": { type: DsCard, inputs: {"Variant": "variant", "Eyebrow": "eyebrow", "Title": "title", "Body": "body"} },
  "Accordion": { type: DsAccordion, inputs: {"Open": "open", "State": "state", "Tone": "tone", "Title": "title", "Subtitle": "subtitle", "Show subtitle": "showSubtitle", "Body": "body", "Show action": "showAction"} },
  "Breadcrumb": { type: DsBreadcrumb, inputs: {"Levels": "levels", "Current page": "currentPage"} },
  "Select": { type: DsSelect, inputs: {"Label": "label", "Help text": "helpText", "Error message": "errorMessage", "Show optional": "showOptional", "Value": "value", "State": "state", "Show label": "showLabel", "Show help text": "showHelpText", "Size": "size"} },
  "Tab": { type: DsTab, inputs: {"Selected": "selected", "Label": "label", "Has menu": "hasMenu"} },
  "Pagination": { type: DsPagination, inputs: {"Variant": "variant", "Position": "position", "Summary": "summary", "Show page size": "showPageSize"} },
  "Dialog": { type: DsDialog, inputs: {"Type": "type"} },
  "Modal": { type: DsModal, inputs: {"Size": "size", "Title": "title", "Show footer": "showFooter"} },
  "Alert": { type: DsAlert, inputs: {"Variant": "variant", "Message": "message", "Dismissible": "dismissible", "Action": "action"} },
  "Link": { type: DsLink, inputs: {"Size": "size", "State": "state", "Label": "label", "Trailing icon": "trailingIcon"} },
  "Tooltip": { type: DsTooltip, inputs: {"Text": "text"} },
  "Status": { type: DsStatus, inputs: {"Variant": "variant", "Label": "label"} },
  "Callout": { type: DsCallout, inputs: {"Variant": "variant", "Body": "body", "Show icon": "showIcon"} },
  "Stat": { type: DsStat, inputs: {"Trend": "trend", "Label": "label", "Value": "value"} },
  "Empty state": { type: DsEmptyState, inputs: {"Title": "title", "Body": "body", "Show icon": "showIcon", "Show action": "showAction", "Action label": "actionLabel"} },
  "Prose": { type: DsProse, inputs: {"Heading": "heading", "Show heading": "showHeading", "Body 1": "body1", "Body 2": "body2", "Show second paragraph": "showSecondParagraph"} },
  "Section heading": { type: DsSectionHeading, inputs: {"Link": "link", "Title": "title"} },
  "Search field": { type: DsSearchField, inputs: {"Size": "size", "Text": "text", "Shortcut": "shortcut", "Show shortcut": "showShortcut"} },
  "Nav item": { type: DsNavItem, inputs: {"Style": "style", "Label": "label", "Show count": "showCount", "Count": "count", "Show chevron": "showChevron", "Show icon": "showIcon"} },
  "Home link": { type: DsHomeLink, inputs: {"State": "state"} },
  "Catalogue nav": { type: DsCatalogueNav, inputs: {"Depth": "depth", "Eyebrow": "eyebrow", "Show eyebrow": "showEyebrow"} },
  "Number stepper": { type: DsNumberStepper, inputs: {"State": "state", "Value": "value"} },
  "Step indicator": { type: DsStepIndicator, inputs: {"Step": "step"} },
  "Segmented control": { type: DsSegmentedControl, inputs: {"Options": "options"} },
  "Option": { type: DsOption, inputs: {"State": "state", "Label": "label"} },
  "Menu item": { type: DsMenuItem, inputs: {"Kind": "kind", "State": "state", "Label": "label", "Show icon": "showIcon"} },
  "Toc item": { type: DsTocItem, inputs: {"Level": "level", "State": "state", "Label": "label"} },
  "Table note": { type: DsTableNote, inputs: {"Text": "text"} },
  "Error summary": { type: DsErrorSummary, inputs: {"Links": "links"} },
  "File attachment row": { type: DsFileAttachmentRow, inputs: {"State": "state", "File name": "fileName"} },
  "Radio group": { type: DsRadioGroup, inputs: {"State": "state", "Legend": "legend", "Hint": "hint"} },
  "Checkbox group": { type: DsCheckboxGroup, inputs: {"State": "state"} },
  "Date input": { type: DsDateInput, inputs: {"Legend": "legend", "Hint": "hint"} },
  "Clarifications": { type: DsClarifications, inputs: {"State": "state", "Title": "title", "Body": "body"} },
  "Badge link": { type: DsBadgeLink, inputs: {"Variant": "variant", "Leading icon": "leadingIcon", "Trailing icon": "trailingIcon"} },
  "Record card": { type: DsRecordCard, inputs: {"State": "state", "Title": "title", "Label 1": "label1", "Value 1": "value1", "Label 2": "label2", "Value 2": "value2", "Label 3": "label3", "Value 3": "value3"} },
  "Nav card": { type: DsNavCard, inputs: {"State": "state", "Title": "title", "Description": "description"} },
  "Course card": { type: DsCourseCard, inputs: {"State": "state", "Title": "title", "Meta": "meta", "Show progress": "showProgress", "Show action": "showAction"} },
  "Resource card": { type: DsResourceCard, inputs: {"State": "state", "Title": "title", "Description": "description", "Show new tag": "showNewTag", "Show tags": "showTags", "Show type tag": "showTypeTag", "Show file info": "showFileInfo", "File info": "fileInfo"} },
  "Menu link": { type: DsMenuLink, inputs: {"Style": "style", "State": "state", "Label": "label"} },
  "Link list": { type: DsLinkList, inputs: {"Rows": "rows"} },
  "Link group": { type: DsLinkGroup, inputs: {"Links": "links", "Heading": "heading", "Heading text": "headingText"} },
  "Category list": { type: DsCategoryList, inputs: {"Count": "count", "Current": "current"} },
  "Table header cell": { type: DsTableHeaderCell, inputs: {"Sort": "sort", "Align": "align", "Label": "label", "Show sort icon": "showSortIcon"} },
  "Utility bar": { type: DsUtilityBar, inputs: {"Link 1": "link1", "Link 2": "link2", "Link 3": "link3", "Link 4": "link4", "Link 5": "link5"} },
  "Toolbar": { type: DsToolbar, inputs: {"Variant": "variant"} },
  "Menu": { type: DsMenu, inputs: {"Kind": "kind"} },
  "Option list": { type: DsOptionList, inputs: {} },
  "Summary list": { type: DsSummaryList, inputs: {"Breakpoint": "breakpoint"} },
  "Table of contents": { type: DsTableOfContents, inputs: {"Layout": "layout", "Expanded": "expanded", "Heading": "heading"} },
  "Page header": { type: DsPageHeader, inputs: {"Show breadcrumb": "showBreadcrumb", "Show status tag": "showStatusTag", "Show last reviewed": "showLastReviewed", "Show intro": "showIntro", "Show secondary action": "showSecondaryAction", "Show action": "showAction", "Show actions": "showActions", "Title": "title", "Intro": "intro"} },
  "Footer": { type: DsFooter, inputs: {"Layout": "layout"} },
  "Sidebar": { type: DsSidebar, inputs: {"Show item 3": "showItem3", "Show item 4": "showItem4", "Show item 5": "showItem5", "Show spacer": "showSpacer", "Show footer item": "showFooterItem"} },
  "App header": { type: DsAppHeader, inputs: {"Variant": "variant", "Product name": "productName", "Menu button": "menuButton", "Show user name": "showUserName", "Show utility bar": "showUtilityBar", "Show section tabs": "showSectionTabs", "Name opens menu": "nameOpensMenu", "Show chevron": "showChevron", "Name state": "nameState"} },
  "Tag": { type: DsTag, inputs: {"Type": "type", "Selected": "selected", "State": "state", "Label": "label"} },
  "Combobox": { type: DsCombobox, inputs: {"Label": "label", "Help text": "helpText", "Error message": "errorMessage", "Show optional": "showOptional", "Value": "value", "State": "state", "Size": "size"} },
  "Multiselect": { type: DsMultiselect, inputs: {"Label": "label", "Help text": "helpText", "Error message": "errorMessage", "Show optional": "showOptional", "Value": "value", "State": "state"} },
  "Avatar": { type: DsAvatar, inputs: {"Initials": "initials", "Type": "type", "Size": "size", "Tone": "tone"} },
  "Divider": { type: DsDivider, inputs: {"Orientation": "orientation", "Strength": "strength"} },
  "Toast": { type: DsToast, inputs: {"Variant": "variant", "Message": "message", "Dismissible": "dismissible", "Action": "action"} },
  "Drawer": { type: DsDrawer, inputs: {"Body": "body", "Title": "title", "Show footer": "showFooter", "Side": "side", "Size": "size"} },
  "Popover": { type: DsPopover, inputs: {"Body": "body", "Title": "title", "Show footer": "showFooter", "Size": "size"} },
  "Segment": { type: DsSegment, inputs: {"Selected": "selected", "State": "state", "Label": "label"} },
  "Form panel": { type: DsFormPanel, inputs: {"Title": "title"} },
  "Table": { type: DsTable, inputs: {"State": "state"} },
  "Table row": { type: DsTableRow, inputs: {"Row": "row"} },
  "Table cell": { type: DsTableCell, inputs: {"Type": "type", "Align": "align", "Text": "text", "Heading": "heading", "Primary": "primary", "Secondary": "secondary"} },
  "Table group header": { type: DsTableGroupHeader, inputs: {"Label": "label"} },
  "Table empty": { type: DsTableEmpty, inputs: {"Action": "action", "Title": "title", "Message": "message"} },
  "Page item": { type: DsPageItem, inputs: {"Current": "current", "State": "state", "Label": "label"} },
  "Page link": { type: DsPageLink, inputs: {"Direction": "direction", "State": "state", "Title": "title"} },
  "Account menu": { type: DsAccountMenu, inputs: {} },
  "Resource list": { type: DsResourceList, inputs: {"Layout": "layout", "Title": "title"} },
  "Media": { type: DsMedia, inputs: {"Type": "type", "Aspect": "aspect", "Caption": "caption", "Show caption": "showCaption", "Credit": "credit", "Show credit": "showCredit"} },
  "External content": { type: DsExternalContent, inputs: {"Style": "style"} },
  "Resource preview": { type: DsResourcePreview, inputs: {"Kind": "kind"} },
  "Search modal": { type: DsSearchModal, inputs: {"Layout": "layout", "State": "state", "Breakpoint": "breakpoint"} },
  "Content heading": { type: DsContentHeading, inputs: {"Title": "title", "Show action": "showAction", "Breakpoint": "breakpoint"} },
  "PSP card": { type: DsPspCard, inputs: {"Label": "label", "Title": "title", "Description": "description", "Show see also": "showSeeAlso", "Breakpoint": "breakpoint"} },
  "Resource group card": { type: DsResourceGroupCard, inputs: {"Expanded": "expanded", "State": "state", "Show header": "showHeader", "Show description": "showDescription", "Title": "title", "Description": "description"} },
  "Criteria table": { type: DsCriteriaTable, inputs: {"Columns": "columns", "Layout": "layout", "Expanded": "expanded", "Question": "question", "Criterion": "criterion", "Show clarifications": "showClarifications"} },
  "Criterion sections": { type: DsCriterionSections, inputs: {"Layout": "layout", "Expanded": "expanded", "Question": "question", "Criterion": "criterion", "Heading 1": "heading1", "Body 1": "body1", "Heading 2": "heading2", "Body 2": "body2", "Heading 3": "heading3", "Body 3": "body3", "Heading 4": "heading4", "Body 4": "body4"} },
  "Page content": { type: DsPageContent, inputs: {"Width": "width", "Breakpoint": "breakpoint"} },
  "Page shell": { type: DsPageShell, inputs: {"Layout": "layout", "Breakpoint": "breakpoint"} },
  "Mega menu": { type: DsMegaMenu, inputs: {"Layout": "layout", "Show list 1": "showList1", "Show list 2": "showList2", "Show list 3": "showList3", "Show top resources": "showTopResources", "Show programme switcher": "showProgrammeSwitcher", "Menu title": "menuTitle", "Category title": "categoryTitle"} }
};
