# GIRA — implementation contract V2
Preserve the existing V7 prototype as behavioral reference. Do not migrate until requested.
## Architecture
Use Next.js, React, TypeScript, Tailwind and shadcn/ui. Import canonical CSS variables from studio/tokens.css; map Tailwind semantic utilities to those variables. tokens.json is the portable snapshot; keep it synchronized with CSS. Do not introduce framework default colors or radii.
## Atomic design
Atoms: typography, icon, button, badge, input, label, checkbox, radio, switch, separator, skeleton.
Molecules: pack selector, product card, address field, price summary, feedback, search.
Organisms: catalog, checkout summary, payment form, order tracker, admin table.
Templates: mobile shell, checkout, admin dashboard, marketing layouts.
Pages: preserve all existing client/admin routes and state transitions from app.js.
## States
Default, hover, focus-visible, active, disabled, loading; empty, error, offline, success, out of stock, closed, outside coverage. Use text and icon as well as color. Preserve keyboard access and reduced motion.
## Brand
Display Barlow Condensed, body Roboto. Load identical licensed font versions in browser and Canva before approving parity. Naming is configurable; do not alter visual grammar when renaming. Use real product PNGs, independent background and halo layers, clean typography and safe margins. No invented offers or stock.
## Canva
PNG export is a flattened reference, not an editable Canva template. Exact editable parity requires matching font files, layer coordinates, image crops, gradients and export dimensions; create native Canva templates and compare rendered outputs against reference PNGs before approving. Do not claim automatic sync without verified integration.
## Acceptance
Compare mobile and desktop screenshots; verify checkout and admin behavior; test all component states; validate contrast and keyboard access; test all five marketing dimensions and export. No migration or production deployment without explicit verification.
