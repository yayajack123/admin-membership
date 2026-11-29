# Download section verification

Kind: software. Brand navy/yellow, Manrope, soft radius, kit hover/press layer. Single utility split; the dealt centred hero, mock UI, effects, moments, navigation and footer were omitted to follow the user's one-section brief. Only the existing project logo is used. No invented app screens, version, size or minimum Android.

Checked headless Chrome at 1440×900, 1024×768, 820×1180, 768×1024 and 390×844. Final 1024×768 and 390×844 checks report section height equal to viewport, no fold overflow. Screenshots visually inspected at desktop, laptop and phone. Smaller viewports may scroll to preserve readable content.

JavaScript syntax check passed. Performance checker: zero failures or warnings, no broken requests, zero layout shift. APK download is intentionally unavailable until APK_URL is supplied; an actual APK installation and successful transfer cannot be verified without the APK.

Skill consistency/layout checkers do not pass wholesale. Their marketing-page assumptions flag the missing product visual, nonstandard utility split/inner padded edges, h2 in the single section, category wording in the headline, body word/size budget and no hero markup. The inactive link is flagged as absent CTA. These are documented exceptions for the requested compact download/instructions section, not represented as passing checks. Contrast note was darkened; mobile/laptop fold overflow corrected. Unused mono font token is preserved from generated brand tokens and never applied.

Installation guidance: https://support.google.com/android/answer/9457058 and https://developer.android.com/studio/publish . No instruction to disable Play Protect or bypass a block.

## Fullscreen revision

Removed both eyebrow labels and the outer card (border, radius, max-width and outer spacing). Section now fills the viewport with two edge-to-edge columns, stacking on mobile. Download and information symbols now use Heroicons 24 outline paths with 1.5 stroke, matching the admin icon family. Desktop screenshot inspected. Syntax check passed. The kit layout checker crashed internally (`r.sections is not iterable`), so this revision is not reported as an automated layout pass.

## App mockups and modal

Both client-supplied PNGs are copied unchanged into assets/download and displayed to the right; on phones they appear below the download content. Installation instructions moved into native dialog with accessible title, header/footer close controls, backdrop dismissal and native Escape/focus behavior. Modal body scrolls while header/footer remain visible. Syntax and event-handler checks passed for opening, both closing controls, backdrop dismissal, inside-click preservation and APK remaining unavailable. Desktop screenshot inspected at 1440×900; phone screenshot refreshed at 390×844. Native keyboard/focus behavior relies on HTML dialog and was not interactively browser-tested in this revision.

## Inline actions and hover fix

Desktop (1024px and wider) actions now share one row with a 16px gap and equal 52px height. Phone actions remain stacked. Motion-layer colour variables are mapped to page tokens; the primary hover now blends yellow with navy instead of referring to undefined variables. Guide control has explicit border/background hover and active states, pointer hover is gated for touch devices. Desktop 1440×900 screenshot visually checked; JavaScript syntax passed. Hover colours were checked in source, not via a captured pointer interaction.

## Modal motion implementation

Uses existing --m-panel (200ms), --m-ease and --m-press (90ms) tokens. Modal scales .96 to 1 and fades alongside backdrop, with no child stagger. CSS @starting-style plus discrete display/overlay transitions preserve native dialog semantics. Keyboard open/close and Escape bypass transitions; reduced motion retains opacity without scale. Guide and header-close buttons share token-based press feedback. Mobile actions both measure 52px high.

Headless Chrome runtime probes passed: intermediate entry opacity/transform, settled entry, close/reopen interruption, instant keyboard open/close, reduced-motion opacity without transform, and equal mobile button heights. No dependencies added. Desktop mockups and landing content remain static. Manual slow-motion feel review remains useful for the 200ms dialog/backdrop relationship.
