FreeLanzo Phase 4.3 — Mobile & Conversation UI Patch
This patch is READY for your existing GitHub root layout (all JS and SVG files stored at repository root).

UPLOAD / REPLACE THESE FIVE FILES AT THE ROOT OF THE GITHUB REPOSITORY:
  client-dashboard.html
  freelancer-dashboard.html
  auth.css
  dashboard.css
  messaging.js

No Firebase settings, Firestore rules, or new collections are required.
Do not upload a js/ folder for this patch; your current GitHub repo uses flat/root JS paths.

CHANGES:
- Auth top bar: separate FreeLanzo logo from Back to home, including phone widths.
- Conversation header: 3-dot menu for + Work offer (Client only) and Block/Unblock.
- Mobile dashboard: Sign out option visible below section navigation.
- Mobile chat: inbox/room view with Back to Chats, responsive input and offers.
- Other Phase 4.3 features retained.

TEST AFTER UPLOAD:
1. Hard refresh login on phone: logo and Back to home do not overlap.
2. Client > Messages > Chat > 3 dots: Work offer and Block user.
3. Freelancer > Messages > Chat > 3 dots: Block user (Freelancer cannot send offers).
4. At <= 940px dashboard: Sign out is visible and works.
5. At <= 700px: select a conversation, tap Chats to return, open it again.
6. Verify email login, real chat, and contracts with two test accounts.

Static structure, JS syntax, and CSS layout checks passed.
Live Firebase workflows have not been run by this build.
