// AI 맞춤 보고서 — 외부 AI 전송 전 동의 화면 (한국어·영어)
// - 보내는 정보, 받는 곳(Anthropic, 미국), 목적, 보관, 거부 방법을 보여 준다
// - 필수 동의 2개(민감정보 이용 / 국외 이전)와 선택 동의 1개(서술형 답변)는 모두 비어 있는 상태로 시작한다
// - '보내지 않기'를 누르면 아무것도 전송되지 않는다
// 문구는 public/privacy.html 의 "AI 맞춤 보고서" 항목과 같은 내용을 유지할 것.
import { useState } from "react";
import { CONSENT_VERSION } from "./piiMask";

const C = { bg:"#1A2744", lt:"#243260", dk:"#111B33", teal:"#4ECDC4", stone:"#8899AA", white:"#F8F9FA", ember:"#E8734A", gold:"#F7C948" };

export const CONSENT_TEXT = {
  ko: {
    title: "AI 맞춤 보고서를 만들기 전에",
    intro: "AI 보고서를 만들려면 아래 정보를 외부 AI 서비스로 보내야 해요. 동의하지 않아도 기본 분석 보고서와 추천 수련은 그대로 이용할 수 있어요.",
    rows: [
      ["받는 곳", "Anthropic, PBC (미국) — Claude API (AI 언어 모델 서비스)", true],
      ["보내는 정보", "10개 영역 점수, 응답한 문항의 질문과 고른 답. 수면·통증·소화·심혈관 같은 건강 정보(민감정보)가 들어 있어요.", true],
      ["선택해서 보내는 정보", "서술형 답변 — 아래에서 따로 체크했을 때만 보내요.", false],
      ["보내지 않는 정보", "이름·나이·연락처·계정·기기 식별자, 응답하지 않은 문항. 앱은 이런 정보를 묻지도 않아요.", false],
      ["이용 목적", "지금 이 AI 보고서를 한 번 만드는 데에만 써요. 광고·추적·AI 학습에 쓰지 않아요.", false],
      ["언제·어떻게", "'동의하고 보내기'를 누르는 순간, 숨은책방 서버(Vercel, 미국)를 거쳐 암호화된 연결(HTTPS)로 보내요.", false],
      ["보관 기간", "숨은책방 서버는 응답을 저장하지 않아요. Anthropic은 API로 받은 입력과 출력을 30일 이내에 자동 삭제해요(이용 정책 위반 조사나 법령에 따라 더 오래 보관할 수 있어요).", true],
      ["거부할 권리", "동의하지 않을 수 있어요. '보내지 않기'를 누르면 아무것도 보내지 않고, 기본 보고서는 그대로 볼 수 있어요.", false],
    ],
    cSensitive: "[필수] 만 14세 이상이며, 위 건강 관련 정보(민감정보)를 AI 보고서 생성에 이용하는 데 동의합니다.",
    cTransfer: "[필수] 위 정보를 미국의 Anthropic으로 보내는 것(개인정보 국외 이전)에 동의합니다.",
    cText: "[선택] 서술형 답변도 함께 보냅니다.",
    textWarn: "직접 쓴 글에는 나를 알아볼 수 있는 내용이 담길 수 있어요. 이메일·전화번호·주민등록번호·카드번호·주소 번지 형태는 자동으로 가리지만 완벽하지 않아요. 이름·직장·병원명 같은 내용을 적었다면 체크하지 마세요. (문항당 1,000자까지)",
    agree: "동의하고 보내기", decline: "보내지 않기",
    policy: "개인정보 처리방침 전문 보기", need: "필수 항목 두 개에 동의해야 보낼 수 있어요.",
    version: (v)=>`동의 문구 버전 ${v}`,
  },
  en: {
    title: "Before we create your AI report",
    intro: "To create the AI report, the information below must be sent to an external AI service. If you don't agree, the basic analysis report and recommended practices remain fully available.",
    rows: [
      ["Recipient", "Anthropic, PBC (USA) — Claude API (an AI language-model service)", true],
      ["Data sent", "Your 10 area scores, and the question and chosen answer for each item you answered. This includes health information (sensitive data) such as sleep, pain, digestion and heart health.", true],
      ["Optional data", "Your written answers — sent only if you tick the separate box below.", false],
      ["Not sent", "Name, age, contact details, account or device identifiers, and unanswered items. The app never asks for these.", false],
      ["Purpose", "Used only to create this one AI report. Not used for advertising, tracking or AI training.", false],
      ["When and how", "When you tap \"Agree and send\", over an encrypted connection (HTTPS) via the breathe&books server (Vercel, USA).", false],
      ["Retention", "The breathe&books server does not store your responses. Anthropic automatically deletes API inputs and outputs within 30 days (it may keep them longer to investigate usage-policy violations or where required by law).", true],
      ["Your choice", "You may refuse. Tap \"Don't send\" and nothing is sent; the basic report stays available.", false],
    ],
    cSensitive: "[Required] I am 14 or older and agree to the use of the health information (sensitive data) above to create the AI report.",
    cTransfer: "[Required] I agree to this information being sent to Anthropic in the USA (international transfer of personal data).",
    cText: "[Optional] Also send my written answers.",
    textWarn: "Text you wrote yourself may contain details that identify you. Email addresses, phone, ID and card numbers and street-address numbers are masked automatically, but not perfectly. Leave this unticked if you wrote names, workplaces or hospital names. (Up to 1,000 characters per item)",
    agree: "Agree and send", decline: "Don't send",
    policy: "Read the full Privacy Policy", need: "Please agree to both required items to send.",
    version: (v)=>`Consent text version ${v}`,
  },
};

function Check({ checked, onChange, label, testId }) {
  return (
    <label data-testid={testId} style={{ display:"flex", gap:10, alignItems:"flex-start", cursor:"pointer", margin:"10px 0", fontSize:13.5, lineHeight:1.6, color:C.white }}>
      <input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)}
        style={{ width:20, height:20, marginTop:2, accentColor:C.teal, flexShrink:0 }}/>
      <span>{label}</span>
    </label>
  );
}

// onAgree({ withText, consent }) 를 부르면 그때 전송한다. onDecline 은 아무것도 보내지 않는다.
export default function AiConsent({ lang = "ko", hasText = false, onAgree, onDecline }) {
  const t = CONSENT_TEXT[lang];
  const [sensitive, setSensitive] = useState(false);
  const [transfer, setTransfer] = useState(false);
  const [withText, setWithText] = useState(false);
  const ok = sensitive && transfer;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="ai-consent-title" data-testid="ai-consent"
      style={{ position:"fixed", inset:0, background:"rgba(10,16,32,0.82)", zIndex:1000, overflowY:"auto",
        WebkitOverflowScrolling:"touch", padding:"20px 14px" }}>
      <div style={{ maxWidth:520, margin:"0 auto", background:C.bg, border:`1px solid ${C.teal}55`, borderRadius:18,
        padding:"22px 18px", fontFamily:"'Noto Sans KR',sans-serif", color:C.white }}>
        <div id="ai-consent-title" style={{ fontSize:18, fontWeight:800, marginBottom:8 }}>🔒 {t.title}</div>
        <div style={{ fontSize:13.5, lineHeight:1.8, color:C.white, marginBottom:14 }}>{t.intro}</div>
        <div style={{ background:C.dk, borderRadius:12, padding:"4px 14px", marginBottom:12 }}>
          {t.rows.map(([k, v, strong]) => (
            <div key={k} style={{ padding:"10px 0", borderBottom:"1px solid rgba(136,153,170,0.18)" }}>
              <div style={{ fontSize:11.5, color:C.teal, fontWeight:700, marginBottom:3 }}>{k}</div>
              {/* 민감정보·받는 자·보관 기간은 더 크고 굵게 (개인정보 보호법 시행령 제17조) */}
              <div style={{ fontSize: strong ? 15 : 12.5, fontWeight: strong ? 700 : 400, lineHeight:1.7,
                color: strong ? C.gold : C.white }}>{v}</div>
            </div>
          ))}
        </div>
        <Check testId="c-sensitive" checked={sensitive} onChange={setSensitive} label={t.cSensitive}/>
        <Check testId="c-transfer" checked={transfer} onChange={setTransfer} label={t.cTransfer}/>
        {hasText && (
          <div style={{ borderTop:"1px solid rgba(136,153,170,0.18)", marginTop:6, paddingTop:4 }}>
            <Check testId="c-text" checked={withText} onChange={setWithText} label={t.cText}/>
            <div style={{ fontSize:11.5, color:C.stone, lineHeight:1.7, margin:"-4px 0 8px 30px" }}>{t.textWarn}</div>
          </div>
        )}
        <a href="/privacy.html" target="_blank" rel="noopener noreferrer"
          style={{ display:"inline-block", fontSize:12.5, color:C.gold, textDecoration:"underline", margin:"6px 0 14px" }}>{t.policy} ↗</a>
        {!ok && <div style={{ fontSize:11.5, color:C.stone, marginBottom:8 }}>{t.need}</div>}
        <button data-testid="consent-agree" disabled={!ok}
          onClick={()=>onAgree({ withText: hasText && withText,
            consent: { v: CONSENT_VERSION, sensitive: true, transfer: true, text: hasText && withText } })}
          style={{ width:"100%", padding:"15px 0", borderRadius:12, border:"none", fontSize:15, fontWeight:800,
            background: ok ? C.teal : "#3a4766", color: ok ? C.dk : C.stone, cursor: ok ? "pointer" : "not-allowed", marginBottom:10 }}>
          {t.agree}
        </button>
        <button data-testid="consent-decline" onClick={onDecline}
          style={{ width:"100%", padding:"13px 0", borderRadius:12, border:`1px solid ${C.stone}`, background:"transparent",
            color:C.white, fontSize:14, cursor:"pointer" }}>
          {t.decline}
        </button>
        <div style={{ fontSize:10.5, color:C.stone, textAlign:"center", marginTop:12 }}>{t.version(CONSENT_VERSION)}</div>
      </div>
    </div>
  );
}
