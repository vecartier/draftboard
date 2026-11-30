# Draftboard draft format

A draft is JSON: { "frames": [Frame], "flows"?: [{ "from": frameName, "to": frameName, "via"?: label }], "flowchart"?: Flowchart }.
"flowchart" adds flowchart steps and connections, laid out automatically (format in flowchart-reference.md).
A flow is a connector that follows both screens (it takes an optional "label"): from the element on the "from" screen whose label or text is "via" (a button such as "Checkout"), or from the whole screen without "via". Never draw arrows or lines for navigation.

Frame: { "name", "device"?: "iphone-17-pro" (default) | other device id | "custom" (then "width", "height"); a device frame takes a taller "height" for a long scrolling page,
  "x"?, "y"? (canvas position; default: to the right of existing content), "padding"?: 20, "gap"?: 12, "children": [Node] }
Children stack top to bottom from just under the system bar, inside the padding.

Node (all coordinates relative to the frame; every node also takes the layout keys below):
- { "type": "text", "text", "style"?: "display"|"title"|"heading"|"subheading"|"body"|"small"|"caption"|"footnote", "size"?, "bold"?, "font"?: "system"|"rounded"|"serif"|"mono"|"handwritten", "color"?: "#rrggbb" }
- { "type": "component", "component": button|navigationBar|tabBar|listRow|toggle|textField|searchBar|segmentedControl|slider|card|imagePlaceholder,
    "label"? (segmentedControl: "A, B, C"), "fill"?, "color"? (foreground) }  navigationBar and tabBar span the full width; tabBar pins to the bottom.
- { "type": "wireframe", "id" } a grey sketch block from the library (see the reference for ids, e.g. hero, listRow, card, form, emptyState)
- { "type": "rect"|"ellipse", "fill"?, "stroke"?, "radius"? }
- { "type": "line" } a hairline divider
- { "type": "icon", "name"?: Lucide name like "house" or "chevron-right" (omit for a placeholder), "size"?: 24, "color"? }
- { "type": "image" } an image placeholder (default full width, 0.6 aspect)
- { "type": "spacer", "height" }
- { "type": "row", "children": [Node], "gap"?: 8, "justify"?: "start"|"center"|"end"|"spaceBetween" } lays children left to right, centred vertically.
Layout keys: "width"?: number | "fill", "height"?, "align"?: "leading"|"center"|"trailing", "gapAfter"?,
  "bleed"?: true (ignore padding, full width), "pin"?: "top"|"bottom", "x"?/"y"? (absolute inside the frame; y skips the stack).

Keep it a wireframe: real labels and copy, few colours, one idea per screen. Use flows for navigation between frames, with "via" naming the button or row that leads there.

## Catalog

### devices
- {"id": "iphone-18-pro", "name": "iPhone 18 Pro", "width": 402, "height": 874, "topInset": 62}
- {"id": "iphone-18-pro-max", "name": "iPhone 18 Pro Max", "width": 440, "height": 956, "topInset": 62}
- {"id": "iphone-duo-folded", "name": "iPhone Duo (folded)", "width": 466, "height": 678, "topInset": 62}
- {"id": "iphone-duo-open", "name": "iPhone Duo (open)", "width": 669, "height": 951, "topInset": 62}
- {"id": "iphone-17-pro", "name": "iPhone 17 Pro", "width": 402, "height": 874, "topInset": 62}
- {"id": "iphone-17", "name": "iPhone 17", "width": 402, "height": 874, "topInset": 62}
- {"id": "iphone-17-pro-max", "name": "iPhone 17 Pro Max", "width": 440, "height": 956, "topInset": 62}
- {"id": "iphone-air", "name": "iPhone Air", "width": 420, "height": 912, "topInset": 62}
- {"id": "iphone-se", "name": "iPhone SE", "width": 375, "height": 667, "topInset": 20}
- {"id": "android-large", "name": "Android Large", "width": 412, "height": 915, "topInset": 36}
- {"id": "android-compact", "name": "Android Compact", "width": 360, "height": 800, "topInset": 32}
- {"id": "ipad-mini", "name": "iPad mini", "width": 744, "height": 1133, "topInset": 24}
- {"id": "ipad-air-11", "name": "iPad Air 11\"", "width": 820, "height": 1180, "topInset": 24}
- {"id": "ipad-pro-11", "name": "iPad Pro 11\"", "width": 834, "height": 1210, "topInset": 24}
- {"id": "ipad-pro-13", "name": "iPad Pro 13\"", "width": 1032, "height": 1376, "topInset": 24}
- {"id": "android-tablet", "name": "Android Tablet", "width": 800, "height": 1280, "topInset": 24}
- {"id": "macbook-air-13", "name": "MacBook Air 13\"", "width": 1470, "height": 956, "topInset": 32}
- {"id": "macbook-pro-14", "name": "MacBook Pro 14\"", "width": 1512, "height": 982, "topInset": 32}
- {"id": "macbook-pro-16", "name": "MacBook Pro 16\"", "width": 1728, "height": 1117, "topInset": 32}
- {"id": "laptop-hd", "name": "Laptop 1366×768", "width": 1366, "height": 768, "topInset": 0}
- {"id": "desktop-1080", "name": "Desktop 1920×1080", "width": 1920, "height": 1080, "topInset": 0}
- {"id": "browser", "name": "Browser", "width": 1440, "height": 900, "topInset": 44}
- {"id": "mac-window", "name": "Mac Window", "width": 1280, "height": 800, "topInset": 52}
- {"id": "watch-46", "name": "Apple Watch 46mm", "width": 208, "height": 248, "topInset": 0}
- {"id": "watch-42", "name": "Apple Watch 42mm", "width": 187, "height": 223, "topInset": 0}
- {"id": "watch-ultra", "name": "Apple Watch Ultra", "width": 205, "height": 251, "topInset": 0}
- {"id": "carplay", "name": "CarPlay", "width": 800, "height": 480, "topInset": 0}
- {"id": "carplay-wide", "name": "CarPlay Widescreen", "width": 1920, "height": 720, "topInset": 0}
- {"id": "car-portrait", "name": "Car Portrait Screen", "width": 768, "height": 1024, "topInset": 0}
- {"id": "tv-1080", "name": "TV 1080p", "width": 1920, "height": 1080, "topInset": 0}
- {"id": "custom", "name": "Custom frame (give width and height)"}

### components
- {"kind": "button", "title": "Button", "width": 200, "height": 48, "defaultLabel": "Continue"}
- {"kind": "navigationBar", "title": "Navigation Bar", "width": 402, "height": 52, "defaultLabel": "Title"}
- {"kind": "tabBar", "title": "Tab Bar", "width": 402, "height": 84, "defaultLabel": ""}
- {"kind": "listRow", "title": "List Row", "width": 370, "height": 48, "defaultLabel": "List item"}
- {"kind": "toggle", "title": "Toggle", "width": 52, "height": 32, "defaultLabel": ""}
- {"kind": "textField", "title": "Text Field", "width": 340, "height": 44, "defaultLabel": "Placeholder"}
- {"kind": "searchBar", "title": "Search Bar", "width": 370, "height": 36, "defaultLabel": "Search"}
- {"kind": "segmentedControl", "title": "Segmented Control", "width": 300, "height": 32, "defaultLabel": "First, Second, Third"}
- {"kind": "slider", "title": "Slider", "width": 280, "height": 28, "defaultLabel": ""}
- {"kind": "card", "title": "Card", "width": 300, "height": 240, "defaultLabel": "Card title"}
- {"kind": "imagePlaceholder", "title": "Image", "width": 200, "height": 152, "defaultLabel": ""}

### wireframes
- {"category": "Common", "items": [{"id": "button", "title": "Button", "about": "Primary button: the main action on the screen.", "width": 200, "height": 48},{"id": "secondaryButton", "title": "Secondary Button", "about": "Secondary (outlined) button: a less important action next to a primary one.", "width": 200, "height": 48},{"id": "iconButton", "title": "Icon Button", "about": "Round icon-only button; swap the placeholder icon for the real one.", "width": 44, "height": 44},{"id": "textField", "title": "Text Field", "about": "Labelled single-line text input with placeholder text.", "width": 340, "height": 70},{"id": "textArea", "title": "Text Area", "about": "Multi-line text input for longer text.", "width": 340, "height": 120},{"id": "dropdown", "title": "Dropdown", "about": "Dropdown / select menu showing the current choice and a down chevron; opens a list of options.", "width": 240, "height": 44},{"id": "checkbox", "title": "Checkbox", "about": "Checkbox with a label, shown checked.", "width": 200, "height": 24},{"id": "radio", "title": "Radio Button", "about": "Radio button with a label, shown selected; one choice out of several.", "width": 200, "height": 24},{"id": "toggle", "title": "Toggle", "about": "On/off switch, shown on.", "width": 52, "height": 32},{"id": "slider", "title": "Slider", "about": "Slider for a value in a range, set to about 60%.", "width": 280, "height": 28},{"id": "stepper", "title": "Stepper", "about": "Stepper: minus and plus buttons to change a number.", "width": 100, "height": 32},{"id": "progress", "title": "Progress Bar", "about": "Progress bar, about 45% done.", "width": 280, "height": 8},{"id": "segmentedControl", "title": "Segmented Control", "about": "Segmented control: pick one of a few options; the first segment is selected (white).", "width": 300, "height": 32},{"id": "chips", "title": "Chips", "about": "Filter chips / tags; the first is selected (filled).", "width": 260, "height": 32},{"id": "badge", "title": "Badge", "about": "Small status badge or count label.", "width": 64, "height": 24},{"id": "avatar", "title": "Avatar", "about": "Round user avatar (profile picture).", "width": 48, "height": 48},{"id": "card", "title": "Card", "about": "Card with an image on top, a title and supporting text; usually tappable.", "width": 300, "height": 240},{"id": "imagePlaceholder", "title": "Image", "about": "Image or media placeholder.", "width": 200, "height": 152},{"id": "divider", "title": "Divider", "about": "Thin horizontal divider line between content.", "width": 320, "height": 1},{"id": "paragraph", "title": "Paragraph", "about": "Body copy placeholder that wraps over several lines.", "width": 320, "height": 64}]}
- {"category": "Mobile", "items": [{"id": "statusBar", "title": "Status Bar", "about": "iOS status bar (time, signal, battery). Provided by the system: don't build it.", "width": 402, "height": 54},{"id": "navigationBar", "title": "Navigation Bar", "about": "iOS navigation bar: back button (chevron + 'Back') on the left that returns to the previous screen, centred title, optional action icon on the right.", "width": 402, "height": 52},{"id": "navigationBackBar", "title": "Detail Navigation Bar", "about": "Navigation bar for a pushed detail screen: back chevron with the previous screen's title on the left, centred title, an Edit text action on the right.", "width": 402, "height": 52},{"id": "largeTitle", "title": "Large Title", "about": "iOS large-title header: back and action icons above a large screen title; the title shrinks into the navigation bar on scroll.", "width": 402, "height": 96},{"id": "searchBar", "title": "Search Bar", "about": "Search field with a magnifying-glass icon.", "width": 370, "height": 36},{"id": "tabBar", "title": "Tab Bar", "about": "Bottom tab bar: switches between the app's top-level sections, one tab per icon + label. The first tab is the selected one (darker). Stays at the bottom of every top-level screen.", "width": 402, "height": 84},{"id": "toolbar", "title": "Toolbar", "about": "Bottom toolbar of icon actions for the current screen.", "width": 402, "height": 50},{"id": "listRow", "title": "List Row", "about": "Tappable list row: leading icon, title, trailing chevron that opens a detail screen.", "width": 370, "height": 48},{"id": "subtitleRow", "title": "Row with Subtitle", "about": "List row with an avatar or thumbnail, title, subtitle and a trailing detail value.", "width": 370, "height": 64},{"id": "toggleRow", "title": "Toggle Row", "about": "Settings row with a label and an on/off switch (on).", "width": 370, "height": 48},{"id": "sectionHeader", "title": "Section Header", "about": "Small uppercase header above a group of list rows.", "width": 370, "height": 32},{"id": "list", "title": "List", "about": "Plain list: rows with an avatar, name, preview text and time, separated by dividers; each row opens a detail screen. Scrolls.", "width": 370, "height": 288},{"id": "insetList", "title": "Inset Grouped List", "about": "Inset grouped list (iOS Settings style): a section header over a rounded group of rows with icons; rows open with a chevron, one row has a switch (on).", "width": 370, "height": 212},{"id": "banner", "title": "Notification", "about": "Push notification banner.", "width": 370, "height": 76},{"id": "alert", "title": "Alert", "about": "Alert dialog: title, short message and two buttons (Cancel and the confirm action, bold).", "width": 270, "height": 150},{"id": "actionSheet", "title": "Action Sheet", "about": "Action sheet sliding up from the bottom: a few actions and a separate Cancel button.", "width": 370, "height": 236},{"id": "bottomSheet", "title": "Bottom Sheet", "about": "Bottom sheet over the screen: grabber handle, title, close icon, content and a primary button.", "width": 402, "height": 320},{"id": "contextMenu", "title": "Context Menu", "about": "Context menu (long press or right-click): a floating list of actions with icons; the last one, Delete, is destructive.", "width": 250, "height": 176},{"id": "toast", "title": "Toast", "about": "Toast / snackbar: a short confirmation near the bottom with an Undo action; it goes away by itself.", "width": 340, "height": 52},{"id": "emptyState", "title": "Empty State", "about": "Empty state: icon, message and a button that gets the user started.", "width": 300, "height": 220},{"id": "pageDots", "title": "Page Dots", "about": "Page indicator dots; the first page is current.", "width": 64, "height": 8},{"id": "fab", "title": "Floating Button", "about": "Floating action button for the main action, usually bottom right.", "width": 56, "height": 56},{"id": "carousel", "title": "Carousel", "about": "Horizontal carousel of cards that scrolls sideways, with page dots.", "width": 402, "height": 200},{"id": "keyboard", "title": "Keyboard", "about": "On-screen keyboard. Provided by the system: don't build it.", "width": 402, "height": 290},{"id": "onboarding", "title": "Onboarding Page", "about": "Onboarding page: illustration, headline, short text and a Continue button.", "width": 340, "height": 420}]}
- {"category": "Web", "items": [{"id": "topNav", "title": "Top Navigation", "about": "Website top navigation: logo, main links, sign-in link and a primary button.", "width": 1200, "height": 64},{"id": "sidebar", "title": "Sidebar", "about": "App sidebar navigation: workspace name, nav items with icons (the first is selected), user at the bottom.", "width": 240, "height": 520},{"id": "hero", "title": "Hero Section", "about": "Landing page hero: headline, supporting text, primary and secondary buttons, and an image.", "width": 1200, "height": 480},{"id": "featureGrid", "title": "Feature Grid", "about": "Three feature cards in a row, each with an icon, title and description.", "width": 1080, "height": 200},{"id": "footer", "title": "Footer", "about": "Website footer: logo, link columns and a copyright line.", "width": 1200, "height": 180},{"id": "table", "title": "Data Table", "about": "Data table: header row and rows with name, status pill, date and amount.", "width": 720, "height": 200},{"id": "tabs", "title": "Tabs", "about": "Horizontal tabs switching between views in place; the first tab is selected (underlined).", "width": 480, "height": 44},{"id": "breadcrumbs", "title": "Breadcrumbs", "about": "Breadcrumbs showing where the page sits; the last item is the current page.", "width": 320, "height": 24},{"id": "pagination", "title": "Pagination", "about": "Pagination: previous/next and page numbers; page 1 is current.", "width": 300, "height": 36},{"id": "modal", "title": "Modal Dialog", "about": "Modal dialog over the page: title, close icon, message, Cancel and Confirm buttons.", "width": 480, "height": 260},{"id": "form", "title": "Sign-in Form", "about": "Sign-in form: email and password fields and a Continue button.", "width": 360, "height": 300},{"id": "pricingCard", "title": "Pricing Card", "about": "Pricing plan card: plan name, price per month, included features and a choose button.", "width": 300, "height": 380},{"id": "statCard", "title": "Stat Card", "about": "Dashboard stat card: metric name, big number and a progress bar.", "width": 240, "height": 120},{"id": "tooltip", "title": "Tooltip", "about": "Tooltip: a short hint shown on hover.", "width": 160, "height": 40},{"id": "accordion", "title": "Accordion", "about": "Accordion: expandable sections; the first is open.", "width": 480, "height": 160}]}

### textStyles
- {"style": "title", "fontSize": 34, "bold": true}
- {"style": "heading", "fontSize": 22, "bold": true}
- {"style": "body", "fontSize": 17, "bold": false}
- {"style": "caption", "fontSize": 13, "bold": false}

### icons
"Any Lucide icon name, PascalCase or kebab-case (e.g. \"house\", \"chevron-right\", \"ShoppingCart\"). Omit name for a generic icon placeholder."
