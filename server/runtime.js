// 실행 중에 바뀌는 설정: 대표 도메인이 연결됐는지, 검색 등록 확인 값 (D1 meta 표)
// 대표 주소(site.config.json의 siteUrl)로 첫 요청이 들어오면 그때부터 대표 주소를 쓰고,
// 예전 주소(pages.dev)로 온 방문은 대표 주소로 넘겨요. 도메인을 연결하기 전에는 지금 주소 그대로 동작해요.
import config from '../site.config.json';

export const CANON = String(config.siteUrl || '').replace(/\/+$/, '');
export const CANON_HOST = CANON ? new URL(CANON).hostname : '';
export const RT = { live: false, at: 0, ping: null, v: { naver: '', google: '', bing: '', daum: '' } };
export const VERIFY_KEYS = ['naver', 'google', 'bing', 'daum'];

export async function loadRuntime(env, force = false) {
  const now = Date.now();
  if (!force && RT.at && now - RT.at < 60e3) return RT;
  const keys = ['domain_live', 'indexnow_last', ...VERIFY_KEYS.map((k) => `v_${k}`)];
  const { results } = await env.DB.prepare(`SELECT k, v FROM meta WHERE k IN (${keys.map(() => '?').join(', ')})`).bind(...keys).all();
  const m = Object.fromEntries(results.map((r) => [r.k, r.v]));
  RT.live = m.domain_live === '1';
  try { RT.ping = JSON.parse(m.indexnow_last || 'null'); } catch (e) { RT.ping = null; }
  for (const k of VERIFY_KEYS) RT.v[k] = m[`v_${k}`] || '';
  RT.at = now;
  return RT;
}
export const isLocalHost = (host) => /^(localhost|127\.0\.0\.1|\[::1\])$/.test(host);
