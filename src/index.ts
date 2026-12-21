// @pdl-lex/design: gemeinsame Bausteine der LexoTerm-Werkzeuge.
// CSS getrennt einbinden: import '@pdl-lex/design/tokens.css' und '@pdl-lex/design/fonts.css'.
export { Icon, Logo, ICONS, type IconName } from './icons.js'
export { useIsMobile } from './useIsMobile.js'
export { IS_MAC, kc } from './platform.js'
export { AppHeader, HeaderButton, headerBtn, squareBtn, type AppHeaderLabels } from './AppHeader.js'
export {
  CommandPalette, usePaletteHotkey, workbenchCommands,
  type PaletteCommand, type CommandPaletteLabels, type WorkbenchCommandLabels,
} from './CommandPalette.js'
export { StatusBar, StatusItem, StatusDot, type StatusTone } from './StatusBar.js'
export {
  MobileWorkbench, MobileParams, MobileAction, MobileFill, MobileCards, MobileMenuRow, MobileMenuLabel, useStackOrder,
  type MobileNavItem, type MobileNavGroup, type MobileCardField, type MobileLabels, type StackOrder,
} from './Mobile.js'
export { PinnablePanel, usePinned, type PanelSide } from './PinnablePanel.js'
export { Sparkbars, HBar, Progress, Diff, Segmented, Kbd, type SparkDatum, type SegmentedOption } from './widgets.js'
export {
  cardStyle, inputStyle, Card, Panel, SectionFold, PrimaryButton, GhostButton, IconButton,
  Field, TextInput, TextArea, NumberInput, Select, Toggle, Checkbox, RangeSlider, MonoBadge, Badge, Pill,
  Callout, Eyebrow, EmptyState, Dialog, FilePicker, type ButtonProps, type Tone,
} from './ui.js'
export {
  Tooltip, Menu, MenuItem, MenuLabel, MenuDivider, Drawer, type TooltipPosition,
} from './overlay.js'
export { useToolRoute, useLanguage, routeFromPath, pushRoute, routeHref, setUrlParam, type RouteMap } from './routing.js'
export {
  TextPage, InfoPage, InfoSection, InfoText, InfoLink, InfoSummary, ApiSummary, Endpoint, CodeBlock, RailFoot,
  type PageLanguage, type RailFootItem,
} from './pages.js'
