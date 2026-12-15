// api/_evidence.js — AI 보고서의 근거 검증 (파일명이 _로 시작해 Vercel 라우트가 되지 않는다)
//
// 원칙
// 1. AI는 출처를 '만들' 수 없다. 서버가 준 목록의 id만 태그로 달 수 있다: [P:실천id], [S:출처id]
// 2. [ 오늘 시작하는 한 걸음 ]의 권장 실천은 목록의 실천(P)과 연결된 것만 남긴다.
//    태그가 없거나 목록에 없는 id면 그 권고는 통째로 지운다.
// 3. 다른 부분의 과학적 사실 문장도 목록에 없는 태그를 달았으면 그 문장을 지운다.
// 4. AI가 쓴 URL·출처 이름 줄은 모두 지운다. 화면의 링크는 healthSources.json에서만 나온다.
// 5. 권장 실천이 하나도 남지 않으면, 점수가 가장 낮은 영역의 검증된 기본 실천으로 채운다.

const REG = require("../src/healthSources.json");

const CATS = {
  ko: ["수면", "호흡", "브레인", "장건강", "운동", "통증", "영양", "심혈관", "생활습관", "목표"],
  en: ["sleep", "breath", "brain", "gut", "movement", "pain", "nutrition", "cardiovascular", "lifestyle", "goals"],
};
const PRACTICE_HEAD = { ko: "[ 오늘 시작하는 한 걸음 ]", en: "[ One Step Starting Today ]" };
const NUMS = ["①", "②", "③", "④", "⑤"];
const TAG_RE = /[\[【]\s*([PS])\s*[:：]\s*([A-Za-z0-9-]+)\s*[\]】]/g;

const isSource = id => Object.prototype.hasOwnProperty.call(REG.sources, id);
const isPractice = id => Object.prototype.hasOwnProperty.call(REG.practices, id);

// ── 프롬프트에 붙일 근거 목록 (서버에서 고정) ─────────────────────
function evidencePrompt(lang) {
  const P = Object.entries(REG.practices).map(([id, p]) =>
    `- [P:${id}] ${p[lang]}`).join("\n");
  const S = Object.entries(REG.sources).map(([id, s]) =>
    `- [S:${id}] ${s.note[lang]}`).join("\n");
  if (lang === "ko") {
    return `

근거 규칙 (가장 중요):
- [ 오늘 시작하는 한 걸음 ]의 실천 3가지는 반드시 아래 '검증된 실천 목록'에서만 고릅니다. 이 사람의 응답에 맞게 말투와 예시는 다듬되, 목록에 없는 효과·수치·용량을 덧붙이지 않습니다.
- 각 실천 끝에 고른 실천의 태그를 그대로 하나 붙입니다. 예: ① 오늘 밤부터 같은 시간에 잠자리에 들어 보세요. [P:sleep-schedule]
- 다른 부분에서 건강·의학적 사실(수치, 효과, 원리)을 말할 때는 아래 '근거 요지 목록'에 있는 내용만 쓰고, 그 문장 끝에 해당 태그를 붙입니다. 예: …줄었다는 연구가 있어요. [S:buffey-2022]
- 목록에 없는 사실·통계·연구를 지어내지 않습니다. 확인할 수 없는 내용은 쓰지 않습니다.
- URL, 기관명, 논문 제목을 본문에 직접 쓰지 않습니다. 태그만 씁니다. (출처는 앱이 태그를 보고 따로 보여 줍니다.)
- 사용자의 응답을 짚는 문장, 시적인 문장에는 태그를 붙이지 않습니다.

검증된 실천 목록:
${P}

근거 요지 목록:
${S}`;
  }
  return `

Evidence rules (most important):
- The 3 practices in [ One Step Starting Today ] must be chosen only from the "Verified practice list" below. Adapt the wording and examples to this person, but never add effects, numbers or doses that are not in the list.
- End each practice with the exact tag of the chosen practice. Example: ① Starting tonight, go to bed at the same time. [P:sleep-schedule]
- Elsewhere, when you state a health or medical fact (numbers, effects, mechanisms), use only what is in the "Evidence summary list" and end that sentence with its tag. Example: …lowered post-meal glucose in studies. [S:buffey-2022]
- Never invent facts, statistics or studies that are not in the lists. Leave out anything you cannot support.
- Do not write URLs, organization names or paper titles in the text — only the tags. (The app shows the sources from the tags.)
- Do not tag sentences that only reflect the user's answers or are purely poetic.

Verified practice list:
${P}

Evidence summary list:
${S}`;
}

// ── 후처리 ─────────────────────────────────────────────────
function stripUrlsAndSourceLines(text) {
  return text
    .split("\n")
    .filter(l => !/^\s*(출처|참고\s*문헌|참고|근거|Sources?|References?)\s*[:：]/i.test(l))
    .join("\n")
    .replace(/\(?\s*(https?:\/\/|www\.)[^\s)]+\s*\)?/gi, "")
    .replace(/[ \t]+\n/g, "\n");
}

// 문장 단위로 나눈다 (한국어 ~요./~다. 와 영어 . ! ? 모두)
function sentences(line) {
  const parts = line.match(/[^.!?。…]+(?:[.!?。…]+["'”’)]*|$)\s*/g) || [line];
  // 마침표 뒤에 붙은 태그 조각은 앞 문장에 붙인다 (태그만 지우고 주장이 남는 일이 없도록)
  const out = [];
  const lead = /^(\s*[\[【]\s*[PS]\s*[:：]\s*[A-Za-z0-9-]+\s*[\]】])+\s*/i;
  for (const s of parts) {
    const m = out.length ? s.match(lead) : null;
    if (m) {
      out[out.length - 1] = out[out.length - 1].replace(/\s*$/, " ") + m[0].trim() + " ";
      const rest = s.slice(m[0].length);
      if (rest.trim()) out.push(rest);
    } else out.push(s);
  }
  return out;
}

function makeNumberer() {
  const order = [];
  const num = id => {
    let i = order.indexOf(id);
    if (i < 0) { order.push(id); i = order.length - 1; }
    return i + 1;
  };
  return { num, list: () => order.map((id, i) => ({ n: i + 1, id })) };
}

// 태그를 [n] 번호로 바꾼다. 태그 중 하나라도 목록에 없으면 null (= 근거 없는 문장)
function convertTags(s, numberer, allowP) {
  let bad = false;
  const ns = [];
  const out = s.replace(TAG_RE, (_, kind, rawId) => {
    const id = rawId.toLowerCase();
    if (kind.toUpperCase() === "S" && isSource(id)) ns.push(numberer.num(id));
    else if (kind.toUpperCase() === "P" && allowP && isPractice(id)) REG.practices[id].sources.forEach(x => ns.push(numberer.num(x)));
    else bad = true;
    return "";
  });
  if (bad) return null;
  const uniq = [...new Set(ns)].sort((a, b) => a - b);
  // 태그가 빠진 자리에 남는 " ." " ," 같은 빈칸을 정리한다
  const body = out.replace(/[ \t]+([.,;:!?。])/g, "$1").replace(/\s+$/, "");
  const trail = s.match(/\s*$/)[0];
  return uniq.length ? `${body} ${uniq.map(n => `[${n}]`).join("")}${trail}` : `${body}${trail}`;
}

// 일반 문단: 근거 없는 태그가 달린 문장만 지운다
function processProse(block, numberer) {
  return block.split("\n").map(line => {
    if (!TAG_RE.test(line)) { TAG_RE.lastIndex = 0; return line; }
    TAG_RE.lastIndex = 0;
    return sentences(line).map(s => convertTags(s, numberer, true)).filter(s => s !== null).join("").replace(/\s+$/, "");
  }).join("\n");
}

// 권장 실천: 검증된 실천 태그가 있는 항목만 남긴다
function processPractices(block, lang, scores, numberer, complete) {
  const lines = block.split("\n");
  const items = [];
  let cur = null;
  const intro = [];
  const tail = [];
  for (const l of lines) {
    if (/^\s*※/.test(l)) { tail.push(l.trim()); continue; }   // 마지막 안내 문장은 항상 지킨다
    const m = l.match(/^\s*([①-⑩]|\d+[.)])\s*(.*)$/);
    if (m) { cur = { text: m[2] }; items.push(cur); }
    else if (cur && l.trim()) cur.text += " " + l.trim();
    else if (!cur && l.trim()) intro.push(l);
  }
  const kept = [];
  const usedP = new Set();
  for (const it of items) {
    const tags = [...it.text.matchAll(TAG_RE)];
    const ps = tags.filter(t => t[1].toUpperCase() === "P").map(t => t[2].toLowerCase());
    const allValid = tags.every(t => (t[1].toUpperCase() === "P" ? isPractice(t[2].toLowerCase()) : isSource(t[2].toLowerCase())));
    if (!ps.length || !allValid) continue;              // 검증된 실천과 연결되지 않은 권고는 버린다
    ps.forEach(p => usedP.add(p));
    const conv = convertTags(it.text.trim(), numberer, true);
    if (conv) kept.push(conv);
  }
  // 하나도 남지 않으면 가장 낮은 영역의 기본 실천으로 채운다 (미완성 보고서는 지어 붙이지 않는다)
  if (!kept.length && complete) {
    const keys = CATS[lang];
    const order = [...keys].sort((a, b) => (scores[a] ?? 100) - (scores[b] ?? 100));
    for (const k of order) {
      const pid = REG.fallbackPractice[CATS.en[keys.indexOf(k)]];
      if (!pid || usedP.has(pid)) continue;
      usedP.add(pid);
      kept.push(convertTags(`${REG.practices[pid][lang]}. [P:${pid}]`, numberer, true));
      if (kept.length >= 3) break;
    }
  }
  const body = kept.slice(0, 5).map((t, i) => `${NUMS[i]} ${t}`).join("\n");
  return [...intro, body, ...tail].filter(Boolean).join("\n");
}

function applyEvidence(text, lang, scores, complete = true) {
  const numberer = makeNumberer();
  const clean = stripUrlsAndSourceLines(String(text || ""));
  const head = PRACTICE_HEAD[lang];
  // 소제목 줄 단위로 나눈다
  const parts = clean.split(/^(\[ [^\]\n]+ \])\s*$/m);
  let out = "";
  let sawPractice = false;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (/^\[ [^\]\n]+ \]$/.test(p)) {
      out += p;
      const body = parts[i + 1] ?? "";
      i++;
      if (p === head) {
        sawPractice = true;
        out += "\n" + processPractices(body, lang, scores, numberer, complete) + "\n\n";
      } else {
        out += processProse(body, numberer);
      }
    } else {
      out += processProse(p, numberer);
    }
  }
  if (!sawPractice && complete) {
    // 소제목이 빠진 완성 보고서: 검증된 기본 실천을 붙인다 (마지막 안내 문장보다 앞에)
    const lines = out.trimEnd().split("\n");
    const tail = /^※/.test(lines[lines.length - 1] || "") ? lines.pop() : null;
    const add = `${head}\n${processPractices("", lang, scores, numberer, true)}`;
    out = [...lines, "", add, "", ...(tail ? [tail] : [])].join("\n");
  }
  out = out.replace(/\n{3,}/g, "\n\n").trim();
  return { text: out, sources: numberer.list() };
}

module.exports = { evidencePrompt, applyEvidence };
