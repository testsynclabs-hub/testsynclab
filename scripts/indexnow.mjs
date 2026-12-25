#!/usr/bin/env node
/**
 * IndexNow ping — tells Bing, Yandex, Seznam, Naver (and other IndexNow engines)
 * that pages changed, so they recrawl in hours instead of weeks.
 *
 * Usage (after a production deploy):
 *   node scripts/indexnow.mjs                 # submit every URL in the live sitemap
 *   node scripts/indexnow.mjs /pricing /blog  # submit only these paths
 *
 * The key file lives at public/<INDEXNOW_KEY>.txt and must stay deployed.
 */
const SITE_URL = "https://www.testsynclab.com";
const INDEXNOW_KEY = "a01ed94b5d5b5d4f6e82ddff65c42358";
const ENDPOINT = "https://api.indexnow.org/indexnow";

async function sitemapUrls() {
  const response = await fetch(`${SITE_URL}/sitemap.xml`);
  if (!response.ok) throw new Error(`sitemap.xml returned ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => match[1].trim())
    .filter((url) => url.startsWith(SITE_URL) && !/\.(jpe?g|png|webp)$/i.test(url));
}

async function main() {
  const args = process.argv.slice(2);
  const urls = args.length
    ? args.map((path) => (path.startsWith("http") ? path : `${SITE_URL}${path}`))
    : await sitemapUrls();

  if (!urls.length) {
    console.log("No URLs to submit.");
    return;
  }

  // IndexNow accepts up to 10,000 URLs per request.
  for (let i = 0; i < urls.length; i += 10000) {
    const batch = urls.slice(i, i + 10000);
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: batch,
      }),
    });
    console.log(`IndexNow: ${batch.length} URLs → HTTP ${response.status}`);
    if (response.status >= 400) {
      console.log(await response.text());
      process.exitCode = 1;
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
