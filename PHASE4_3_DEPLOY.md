# FreeLanzo Phase 4.3 — Simplified release (no reporting)

This release is based on Phase 4.2 and intentionally removes the Report option and its Firestore write permission. Block/unblock stays available. There is **no admin dashboard, admin account, bans, or moderation notification system**.

## Deploy
1. Back up your current Firestore rules. Review the supplied `firestore.rules`. Test it using the Firestore Emulator before publishing it in Firebase Console → Firestore Database → Rules, since you are using a real production-linked Firebase project.
2. Upload the website files from this release to GitHub Pages, preserving the `js/` folder structure.
3. Test client and freelancer chat, blocking/unblocking, work offers, email verification, and account deletion.
4. Existing documents in the `reports` Firestore collection, if any, are **not deleted automatically**. Review and delete them manually if appropriate; do not delete unrelated data.

## Notes
- You do **not** need a service account JSON, admin custom claims, `scripts/set-admin.mjs`, or an `admin.html` page.
- `firebase.json`, `package.json`, and `tests/` are for local tooling; GitHub Pages does not need them.
- The included `tests/firestore-rules.test.mjs` was updated to assert that report reads/writes are denied. Run `npm install` and `npm run test:rules` to test in the local emulator (Java required).
- Firestore rules are not automatically deployed by uploading files to GitHub Pages.

## GitHub Pages — only changed/new website files (from Phase 4.2)
- `client-dashboard.html`, `freelancer-dashboard.html`
- `dashboard.css`
- `js/messaging.js`, `js/ui-preferences.js`
- `privacy.html`, `terms.html`

The rest of the ZIP is for a full deploy, local tests, and documentation. If your live website is on **Phase 4.1** rather than 4.2, use `FreeLanzo_Phase_4_3_Patch.zip`, which includes all changes since Phase 4.1.
