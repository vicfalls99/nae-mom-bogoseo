// 근거·출처 표시 — 수련 세션, AI 보고서, 전체 출처 화면에서 함께 쓴다.
// 링크는 모두 healthSources.json에서만 나온다 (AI가 만든 링크는 화면에 나오지 않는다).
import { useState } from "react";
import REG from "./healthSources.json";

const C = { lt:"#243260", dk:"#111B33", teal:"#4ECDC4", stone:"#8899AA", white:"#F8F9FA", ember:"#E8734A", gold:"#F7C948" };

const TXT = {
  ko: {
    sources: "근거 · 출처", show: "펼치기", hide: "접기", open: "원문 보기 ↗",
    safetyTitle: "안전 안내",
    safety: "이 앱은 생활 습관 점검 도구이며 의학적 진단이나 치료를 대신하지 않아요. 통증·어지럼·가슴 답답함이 느껴지면 바로 멈추고, 질환이 있거나 약을 먹고 있다면 새로운 운동·식단을 시작하기 전에 의료진과 상의하세요.",
    all: "근거 자료 · 출처 전체", allSub: "앱의 건강 정보와 권장 수련이 바탕으로 삼은 공공기관 자료와 학술 문헌이에요.",
    checked: (d)=>`링크 확인일 ${d}`, back: "← 돌아가기",
    aiSources: "이 보고서의 권장 실천 근거",
    aiNote: "AI가 쓴 권장 실천은 아래 검증된 출처 목록에 있는 항목만 남겨 표시해요. 근거를 확인할 수 없는 권고는 표시하지 않아요.",
    kind: { gov:"공공기관", clinical:"의료기관", guideline:"진료·권고 지침", review:"체계적 고찰·리뷰", study:"연구 논문" },
  },
  en: {
    sources: "Evidence & Sources", show: "Show", hide: "Hide", open: "Open source ↗",
    safetyTitle: "Safety note",
    safety: "This app is a lifestyle check-in tool and does not replace medical diagnosis or treatment. Stop right away if you feel pain, dizziness or chest tightness, and talk to a clinician before starting new exercise or diet changes if you have a health condition or take medication.",
    all: "All Evidence & Sources", allSub: "Public-health agencies and scientific literature behind the app's health information and recommended practices.",
    checked: (d)=>`Links checked ${d}`, back: "← Back",
    aiSources: "Sources for this report's recommendations",
    aiNote: "Only AI recommendations that match an entry in the verified source list below are shown. Recommendations without confirmed evidence are left out.",
    kind: { gov:"Public health agency", clinical:"Medical center", guideline:"Guideline", review:"Systematic review / review", study:"Research article" },
  },
};

export const getSource = (id) => REG.sources[id] || null;

function SourceItem({ id, lang, n }) {
  const s = getSource(id);
  if (!s) return null;
  const t = TXT[lang];
  return (
    <li style={{ marginBottom: 12, listStyle: "none" }}>
      <div style={{ fontSize: 11, color: C.teal, fontWeight: 700, marginBottom: 2 }}>
        {n ? `[${n}] ` : ""}{s.org}{s.year ? ` · ${s.year}` : ""} <span style={{ color: C.stone, fontWeight: 400 }}>· {t.kind[s.kind] || ""}</span>
      </div>
      <div style={{ fontSize: 12.5, color: C.white, lineHeight: 1.5, marginBottom: 3 }}>{s.title}</div>
      <div style={{ fontSize: 11.5, color: C.stone, lineHeight: 1.6, marginBottom: 4 }}>{s.note[lang]}</div>
      <a href={s.url} target="_blank" rel="noopener noreferrer"
        style={{ fontSize: 12, color: C.gold, textDecoration: "underline", wordBreak: "break-all" }}>
        {t.open}
      </a>
    </li>
  );
}

// 접었다 펼 수 있는 출처 목록 (기본은 펼친 상태 — 심사·사용자 모두 바로 볼 수 있게)
export function SourceList({ ids = [], lang = "ko", defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  const list = ids.filter(getSource);
  if (!list.length) return null;
  const t = TXT[lang];
  return (
    <div style={{ background: C.dk, borderRadius: 12, padding: "12px 14px", margin: "10px 0 14px",
      border: "1px solid rgba(78,205,196,0.18)" }}>
      <button onClick={() => setOpen(!open)}
        style={{ all: "unset", cursor: "pointer", display: "flex", justifyContent: "space-between",
          width: "100%", fontSize: 12, fontWeight: 700, color: C.teal }}>
        <span>📚 {t.sources} ({list.length})</span>
        <span style={{ color: C.stone, fontWeight: 400 }}>{open ? t.hide : t.show}</span>
      </button>
      {open && <ul style={{ padding: 0, margin: "12px 0 0" }}>
        {list.map((id) => <SourceItem key={id} id={id} lang={lang} />)}
      </ul>}
    </div>
  );
}

export function SafetyNote({ text, lang = "ko" }) {
  const t = TXT[lang];
  return (
    <div style={{ background: "rgba(232,115,74,0.10)", border: "1px solid rgba(232,115,74,0.35)",
      borderRadius: 12, padding: "11px 13px", margin: "10px 0", fontSize: 12, lineHeight: 1.7, color: C.white }}>
      <div style={{ fontWeight: 700, color: C.ember, marginBottom: 3 }}>⚠️ {t.safetyTitle}</div>
      {text && <div style={{ marginBottom: 4 }}>{text}</div>}
      <div style={{ color: C.stone }}>{t.safety}</div>
    </div>
  );
}

// AI 보고서 아래에 붙는 번호 출처 목록 (서버가 검증한 id만 받는다)
export function AiSources({ items = [], lang = "ko" }) {
  const list = items.filter((x) => x && getSource(x.id));
  if (!list.length) return null;
  const t = TXT[lang];
  return (
    <div style={{ marginTop: 16, borderTop: "1px solid rgba(78,205,196,0.2)", paddingTop: 12 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.teal, marginBottom: 4 }}>📚 {t.aiSources}</div>
      <div style={{ fontSize: 11, color: C.stone, lineHeight: 1.6, marginBottom: 10 }}>{t.aiNote}</div>
      <ul style={{ padding: 0, margin: 0 }}>
        {list.map((x) => <SourceItem key={x.id} id={x.id} n={x.n} lang={lang} />)}
      </ul>
    </div>
  );
}

// 전체 출처 화면
export function SourcesScreen({ lang = "ko", onBack }) {
  const t = TXT[lang];
  return (
    <div style={{ minHeight: "100vh", background: "#1A2744", color: C.white,
      fontFamily: "'Noto Sans KR',sans-serif", padding: "28px 20px 48px" }}>
      <div style={{ fontSize: 12, color: C.stone, cursor: "pointer", marginBottom: 18 }} onClick={onBack}>{t.back}</div>
      <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 6 }}>📚 {t.all}</div>
      <div style={{ fontSize: 12.5, color: C.stone, lineHeight: 1.7, marginBottom: 6 }}>{t.allSub}</div>
      <div style={{ fontSize: 11, color: C.stone, marginBottom: 18 }}>{t.checked(REG.checked)}</div>
      <SafetyNote lang={lang} />
      <ul style={{ padding: 0, margin: "16px 0 0" }}>
        {Object.keys(REG.sources).map((id) => <SourceItem key={id} id={id} lang={lang} />)}
      </ul>
    </div>
  );
}
