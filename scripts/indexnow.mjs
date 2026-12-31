// Run after publishing: tells Bing and the other IndexNow search engines which public pages to read again.
// The key is public by design: it only proves that whoever sends the list can also publish on the site.
import { readFile } from 'node:fs/promises';

const key = 'de2899a130992e3cd01d92f9748794aa';
const host = 'ruimpinho.github.io';
const sitemap = await readFile('build/sitemap.xml', 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(response.status, urlList.length, 'addresses');
