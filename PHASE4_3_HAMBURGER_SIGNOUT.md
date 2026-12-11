# FreeLanzo Phase 4.3 — Dashboard Hamburger Sign Out Patch

This small patch changes the dashboard navigation only; Firebase setup and database rules are unchanged.

## GitHub Pages (repository root / flat JavaScript layout)
Replace these THREE files with the files inside `FreeLanzo_Phase_4_3_Hamburger_Signout_GitHub_Patch.zip`:

- `client-dashboard.html`
- `freelancer-dashboard.html`
- `dashboard.css`

## Changes
- On mobile/tablet, use the top-right three-line (hamburger) menu. Sign out is now the last action in that menu.
- Removed the extra Sign out button below dashboard sections for small screens.
- Desktop sidebar and Settings sign-out buttons are retained.
- Both roles (Client and Freelancer) behave the same.
- Existing `data-signout` handler in dashboard.js is reused; no JavaScript changes required.
- All other Phase 4.3 UI features remain as before.

## Testing
1. On a phone, open dashboard and tap the three-line menu.
2. Verify Sign out appears at the bottom and signs out.
3. Check the separate mobile button is gone.
4. Verify desktop sidebar Sign out still works.
5. Test Client and Freelancer accounts.

This package uses root-level script links in the GitHub patch to match your current repo. The complete package keeps original `js/` structure for local development.
