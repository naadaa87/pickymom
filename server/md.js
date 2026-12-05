// 본문 쓰기 규칙 (간단한 마크다운)
//   ## 소제목, ### 작은 제목, #### 더 작은 제목
//   | 표 | 칸 | (둘째 줄에 |---|---|)
//   - 목록, 1. 번호 목록
//   > 인용
//   **굵게**, [글자](주소), ![사진 설명](/img/사진번호)
//   빈 줄로 문단을 나눠요. 한 줄 바꿈은 그대로 줄이 바뀌어요.
// 모든 글자는 먼저 이스케이프한 뒤 위 규칙만 HTML로 바꿔요.
import { esc } from './util.js';

function safeHref(url) {
  const u = String(url || '').trim();
  if (/^\/[A-Za-z0-9/_\-.?=&#%]*$/.test(u)) return u;
  if (/^https:\/\/[^\s"'<>]+$/i.test(u)) return u;
  return '';
}

function inline(text) {
  // 사진과 링크를 먼저 자리표로 빼 두고, 나머지를 이스케이프해요.
  const slots = [];
  const keep = (h) => { slots.push(h); return `\u0000${slots.length - 1}\u0000`; };
  let s = String(text);
  s = s.replace(/!\[([^\]\n]{0,120})\]\(([^)\s]+)\)/g, (m, alt, url) => {
    const href = safeHref(url);
    if (!href) return m;
    return keep(`<img src="${esc(href)}" alt="${esc(alt)}" loading="lazy" decoding="async">`);
  });
  s = s.replace(/\[([^\]\n]{1,200})\]\(([^)\s]+)\)/g, (m, label, url) => {
    const href = safeHref(url);
    if (!href) return m;
    const ext = href.startsWith('http');
    return keep(`<a href="${esc(href)}"${ext ? ' class="ext" target="_blank" rel="noopener"' : ''}>${esc(label)}${ext ? '<span class="ex" aria-hidden="true">&#8288;↗</span>' : ''}</a>`);
  });
  s = esc(s);
  s = s.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\u0000(\d+)\u0000/g, (m, i) => slots[Number(i)]);
  return s;
}

const splitRow = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
const isSep = (line) => /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line.trim());

function renderTable(rows) {
  const head = splitRow(rows[0]);
  const body = rows.slice(2).map(splitRow);
  const blank = (c) => !c || /^_+$/.test(c.replace(/[\s/일]/g, '')) ;
  return `<div class="tbl tbl-c${Math.min(head.length, 4)}"><table><thead><tr>${head.map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${head.map((h, i) => {
    const c = r[i] || '';
    return i === 0 ? `<th scope="row">${inline(c)}</th>` : `<td${blank(c) ? ' class="fill"' : ''} data-h="${esc(h.replace(/\*\*/g, ''))}">${inline(c)}</td>`;
  }).join('')}</tr>`).join('')}</tbody></table></div>`;
}

export function renderMarkdown(src) {
  const lines = String(src || '').replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let para = [];
  let list = null; // { tag, items, start }
  let quote = [];
  let gap = false; // 목록 안의 빈 줄

  const flushPara = () => {
    if (para.length) {
      const only = para.length === 1 && /^!\[[^\]]*\]\([^)]+\)$/.test(para[0].trim());
      out.push(only ? `<figure>${inline(para[0].trim())}</figure>` : `<p>${para.map(inline).join('<br>')}</p>`);
      para = [];
    }
  };
  const flushList = () => {
    if (list) {
      const start = list.tag === 'ol' && list.start > 1 ? ` start="${list.start}"` : '';
      out.push(`<${list.tag}${start}>${list.items.map((t) => `<li>${inline(t)}</li>`).join('')}</${list.tag}>`);
      list = null;
    }
  };
  const flushQuote = () => {
    if (quote.length) { out.push(`<blockquote><p>${quote.map(inline).join('<br>')}</p></blockquote>`); quote = []; }
  };
  const flushAll = () => { flushPara(); flushList(); flushQuote(); };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].replace(/\s+$/, '');
    let m;
    if (!line.trim()) { flushPara(); flushQuote(); if (list) gap = true; continue; }
    // 표: | 로 시작하는 줄 + 둘째 줄이 구분선
    if (line.trim().startsWith('|') && lines[i + 1] && isSep(lines[i + 1])) {
      flushAll(); gap = false;
      const rows = [line, lines[i + 1]];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(lines[i]); i++; }
      i--;
      out.push(renderTable(rows));
      continue;
    }
    if ((m = line.match(/^(#{2,4})\s+(.+)$/))) {
      flushAll(); gap = false;
      const tag = `h${m[1].length}`;
      out.push(`<${tag}>${inline(m[2])}</${tag}>`);
      continue;
    }
    if ((m = line.match(/^\s*[-*]\s+(.+)$/))) {
      flushPara(); flushQuote();
      if (!list || list.tag !== 'ul') { flushList(); list = { tag: 'ul', items: [] }; }
      list.items.push(m[1]); gap = false;
      continue;
    }
    if ((m = line.match(/^\s*(\d+)[.)]\s+(.+)$/))) {
      flushPara(); flushQuote();
      if (!list || list.tag !== 'ol') { flushList(); list = { tag: 'ol', items: [], start: Number(m[1]) || 1 }; }
      list.items.push(m[2]); gap = false;
      continue;
    }
    if ((m = line.match(/^>\s?(.*)$/))) {
      flushPara(); flushList(); gap = false;
      quote.push(m[1]);
      continue;
    }
    flushList(); flushQuote(); gap = false;
    para.push(line);
  }
  flushAll();
  return out.join('\n');
}

// 검색 설명이나 목록에 쓸 맨 글자
export function plainText(src, n = 160) {
  const t = String(src || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\|?\s*:?-{2,}.*$/gm, ' ')
    .replace(/\|/g, ' ')
    .replace(/^\s*([-*>]|\d+[.)])\s+/gm, '')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return t.length > n ? t.slice(0, n - 1).trim() + '…' : t;
}

// 본문 속 사진 번호들
export function imageIds(src) {
  const ids = [];
  String(src || '').replace(/\/img\/([A-Za-z0-9_-]{8,40})/g, (m, id) => { ids.push(id); return m; });
  return ids;
}
