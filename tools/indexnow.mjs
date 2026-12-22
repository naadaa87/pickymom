// 사이트맵에서 최근 이틀 안에 바뀐 주소만 골라 빙에 알려요. (SEND_ALL=yes면 전체)
import { readFileSync } from 'node:fs';

const { siteUrl, indexNowKey: key } = JSON.parse(readFileSync(new URL('../site.config.json', import.meta.url), 'utf8'));
const res = await fetch(`${siteUrl}/sitemap.xml`);
if (!res.ok) throw new Error(`사이트맵을 못 읽었어요 (${res.status})`);
const xml = await res.text();
const since = new Date(Date.now() + 9 * 3600e3 - 2 * 864e5).toISOString().slice(0, 10);
const rows = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  loc: (m[1].match(/<loc>([^<]+)/) || [])[1],
  day: ((m[1].match(/<lastmod>([^<]+)/) || [])[1] || '').slice(0, 10),
}));
const urlList = rows.filter((r) => r.loc && (process.env.SEND_ALL === 'yes' || r.day >= since)).map((r) => r.loc.replace(/&amp;/g, '&'));
if (!urlList.length) { console.log('새로 바뀐 주소가 없어요.'); process.exit(0); }
const out = await fetch('https://www.bing.com/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(siteUrl).host, key, keyLocation: `${siteUrl}/${key}.txt`, urlList }),
});
console.log(`빙: ${out.status}, 주소 ${urlList.length}개`);
if (!out.ok) { console.log((await out.text()).slice(0, 300)); process.exit(1); }
