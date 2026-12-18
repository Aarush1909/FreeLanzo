# Veyro 5.5

## Publishing on Vercel

1. Back up the active rules for Firebase project freelanzo-82. Compare them with firestore.rules. Preserve any separate production changes. Publish the updated rules in Firestore Database → Rules before rolling out the website. The older rules reject the new projectUrls field and skills over 180 characters.
2. Update your connected repository with the contents of this folder. Keep index.html at the Vercel project root alongside the scripts, styles and images. Include vercel.json and build.mjs. Vercel runs node build.mjs and serves dist automatically. The source remains in a single folder.
3. Add the production hostname to Firebase Authentication → Settings → Authorized domains if it changed. Check the existing Cloudinary preset and Firebase project before inviting visitors.
4. Sign in as a freelancer, save skills from two categories and add a project with both demo and repository links. Publish the profile. With a separate client account, search for the skills and open both links. Confirm the links point to content intended for sharing. Remove one link, save and recheck.
5. Check Google and email sign-in, verification, messaging and mobile navigation. Review the student draft terms and privacy page before a public launch. Test the final production URL in LinkedIn's Post Inspector.

## Search Console and sharing

Use the URL-prefix property https://veryo.vercel.app/ with the spelling shown here. The domain and brand are spelled differently. If the address changes, update every occurrence of the old address in the HTML, sitemap.xml and robots.txt.

In Search Console, copy the HTML verification tag. In your Vercel project settings, add the Production environment variable GOOGLE_SITE_VERIFICATION with the full HTML tag or just its content value. Do this before pushing to GitHub or redeploy after saving the variable. The DNS TXT record is a separate method. The build includes the tag in the homepage HTML. Keep the variable in place after verification.

Open the deployed homepage and check the page source for google-site-verification. Click Verify in Search Console. In Sitemaps submit sitemap.xml, then inspect the homepage URL and request indexing. Check https://veryo.vercel.app/robots.txt and https://veryo.vercel.app/veyro-share.jpg after deployment. Search engines decide when and whether to index the site.

## Data and limits

The 15 categories contain 50 suggested skills. Custom skills work too. A skill can contain 40 characters and the combined field holds 2,000 characters. A freelancer can appear under their primary category and categories matching selected suggestions. Explore still searches the first 80 loaded profiles.

The first link remains in projectUrl. Additional links are in projectUrls. No migration is required. Each URL can contain 500 characters. There is no link-count cap in the interface. Firestore document and batch size limits apply. The existing limit of 90 projects per freelancer remains. Contact-like strings may be hidden in published copies, including some numeric URLs. Only use links you intend to share. Signed-in users can see published profiles.

## Local tests

Run npm run test:structure with Python installed. Run npm install and npm run test:rules with Java and Node installed for the local Firestore emulator suite. Keep service account keys and private credentials out of the site.
