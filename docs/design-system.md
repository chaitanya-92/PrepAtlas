# PrepAtlas desktop UI

Midnight & Indigo: #F5F6FA, #FFFFFF, #4338CA, #E0E7FF, #172033, #64748B. Inter, Manrope, IBM Plex Mono. Dark mode uses the same semantic tokens. Radix primitives handle dropdowns, alert dialogs, accordions, tooltips, checkboxes, radio answers and action menus. Motion handles progress, route/lesson transitions and instructional diagrams. cmdk handles global search; Sonner handles real action feedback. Use the shared controls rather than ad hoc dropdowns. Motion respects OS reduced-motion preference. Keep 100dvh and scroll within workspaces. Avoid decorative animation while solving questions. 

Native icon assets are checked in; packaging remains disabled until installers are tested. Browser and macOS smoke tests must be run before calling the interface production-ready.

Compact desktop density: 13px lesson text, 24px page title, 17px section title, 16px examples, 12px controls, 11px metadata; 52px header and smaller panel padding. Keep the existing palette and accessible focus behavior.
