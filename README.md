# Compact Rail

A BB theme for small desktop screens.

## More room on desktop

The navigation rail is 40 px wide with 28 px buttons and 16 px icons. Button spacing is 6 px. The thread list fills its available container as you resize the sidebar.

Window gutters on the right and bottom use 60% of BB’s default size: 7.2 px with a 16 px root font. The File Tree panel uses the same outer gutters when installed.

With Chat Sidebar, the theme hides BB’s duplicate new-chat header control. In the framed desktop app it also removes the empty sidebar header row and adds space above Chat Sidebar’s search field. The Office Studio header button is hidden; Office Studio remains available from the side panel’s add-tab menu.

## Activity indicators

Active text labels such as Working and Running show three dots in sequence. The dots keep a fixed width so nearby text stays in place. With reduced motion or forced colors enabled, the dots stay still.

## Activate

Install the plugin, then select Compact Rail in Settings → Appearance. Installing the plugin does not switch your current theme. Choose Default to restore the default layout.

## Compatibility

Requires BB 0.46 or later and Plugin SDK 0.6.37 or later. Compact sizing applies to desktop viewports at least 768 px wide with a fine pointer.

In dark mode, blue-tinted glass appears on the following controls.

- Chat Sidebar quick actions and menus
- Header Pins and File Tree menus
- Quick Reply’s floating reaction toolbar and comment editor
- Sidebar footer panels and BB menus that open upward from the start edge

With reduced transparency, these surfaces use a solid tint. Light mode keeps BB’s default colors.

This theme uses internal BB layout selectors. BB interface updates may require a theme update. File Tree is optional. If it is already open when switching themes, resize the window once to refresh its reserved width.

## Development

```sh
npm install
npm run typecheck
bb plugin build
```

To check nested menus, enable Compact Rail in dark mode and right-click a project
chat in Chat Sidebar. Hover over Project colour, move into the palette and scroll
to the last color. The palette should remain open beyond the parent menu's edge
and highlight the last item. Press Escape without changing the color. Repeat
at 800 × 650 and with reduced transparency enabled.
