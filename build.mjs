// Static Vercel deployment. Only copy browser assets into the public output.
import { mkdirSync, readdirSync, copyFileSync, readFileSync, writeFileSync } from "node:fs";
const setting = (process.env.GOOGLE_SITE_VERIFICATION || "").trim();
const token = setting.match(/\bcontent\s*=\s*["']([A-Za-z0-9_-]+)["']/i)?.[1] || setting;
if (setting && !/^[A-Za-z0-9_-]+$/.test(token)) {
  throw Error("Use the HTML tag from Search Console or its content value for GOOGLE_SITE_VERIFICATION.");
}
mkdirSync("dist", {recursive:true});
for (const name of readdirSync(".")) {
  if (/\.(html|js|css|jpg|svg|png)$/.test(name) || ["sitemap.xml","robots.txt"].includes(name))
    copyFileSync(name, "dist/" + name);
}
if (token) {
  const page = readFileSync("index.html","utf8").replace(/<meta name="google-site-verification"[^>]*>\s*/g,"");
  writeFileSync("dist/index.html",page.replace("</head>",'<meta name="google-site-verification" content="'+token+'"/>\n</head>'));
}
