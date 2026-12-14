"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

type Fields = {
  org: string; name: string; phone: string; email: string; date: string;
  place: string; venue: string; type: string; budget: string; message: string;
};

const empty: Fields = { org: "", name: "", phone: "", email: "", date: "", place: "", venue: "실내", type: "쇼케이스", budget: "미정", message: "" };

// 추후 문의 접수 서버(API)를 붙일 때는 이 함수만 바꾸면 된다.
function submitInquiry(f: Fields) {
  const body = [
    `행사명/기관명: ${f.org}`, `담당자: ${f.name}`, `연락처: ${f.phone}`, `이메일: ${f.email}`,
    `행사 일시: ${f.date}`, `장소: ${f.place} (${f.venue})`, `희망 공연 형태: ${f.type}`, `예산 범위: ${f.budget}`,
    "", "상세 문의 내용:", f.message,
  ].join("\n");
  const subject = `[섭외 문의] ${f.org} / ${f.date}`;
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function BookingForm() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [done, setDone] = useState(false);
  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const validate = () => {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (!f.org.trim()) e.org = "행사명 또는 기관명을 적어 주세요.";
    if (!f.name.trim()) e.name = "담당자 이름을 적어 주세요.";
    if (!f.phone.trim() && !f.email.trim()) e.phone = "연락처나 이메일 중 하나는 적어 주세요.";
    if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "이메일 주소 형식을 확인해 주세요.";
    if (!f.date.trim()) e.date = "행사 일시를 적어 주세요. 미정이면 '미정'이라고 적어 주세요.";
    if (!f.message.trim()) e.message = "문의 내용을 적어 주세요.";
    return e;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      submitInquiry(f);
      setDone(true);
    }
  };

  const err = (k: keyof Fields) => (errors[k] ? <p className="err" role="alert">{errors[k]}</p> : null);

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div>
        <label htmlFor="bk-org">행사명 / 기관명 <span className="req">*</span></label>
        <input id="bk-org" value={f.org} onChange={set("org")} autoComplete="organization" />
        {err("org")}
      </div>
      <div>
        <label htmlFor="bk-name">담당자 이름 <span className="req">*</span></label>
        <input id="bk-name" value={f.name} onChange={set("name")} autoComplete="name" />
        {err("name")}
      </div>
      <div>
        <label htmlFor="bk-phone">연락처</label>
        <input id="bk-phone" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="bk-email">이메일</label>
        <input id="bk-email" type="email" value={f.email} onChange={set("email")} autoComplete="email" />
        {err("email")}
      </div>
      <div>
        <label htmlFor="bk-date">행사 일시 <span className="req">*</span></label>
        <input id="bk-date" value={f.date} onChange={set("date")} placeholder="예: 2027.05.03 오후 2시" />
        {err("date")}
      </div>
      <div>
        <label htmlFor="bk-place">행사 장소</label>
        <input id="bk-place" value={f.place} onChange={set("place")} placeholder="예: 대구 ○○초등학교 강당" />
      </div>
      <div>
        <label htmlFor="bk-venue">실내 / 야외</label>
        <select id="bk-venue" value={f.venue} onChange={set("venue")}>
          <option>실내</option><option>야외</option><option>미정</option>
        </select>
      </div>
      <div>
        <label htmlFor="bk-type">희망 공연 형태</label>
        <select id="bk-type" value={f.type} onChange={set("type")}>
          <option>쇼케이스</option><option>단독공연</option><option>축제기획</option><option>교육</option>
        </select>
      </div>
      <div className="full">
        <label htmlFor="bk-budget">예산 범위</label>
        <select id="bk-budget" value={f.budget} onChange={set("budget")}>
          <option>미정</option><option>300만 원 미만</option><option>300만~500만 원</option>
          <option>500만~1,000만 원</option><option>1,000만 원 이상</option>
        </select>
      </div>
      <div className="full">
        <label htmlFor="bk-message">상세 문의 내용 <span className="req">*</span></label>
        <textarea id="bk-message" value={f.message} onChange={set("message")} placeholder="예상 관객층과 규모, 희망 공연 시간 등을 적어 주세요." />
        {err("message")}
      </div>
      <div className="full acts" style={{ alignItems: "center" }}>
        <button type="submit" className="btn btn-primary">문의 메일 작성하기</button>
        <p className="hint">
          {done
            ? `메일 앱이 열리지 않으면 ${site.email} 로 직접 보내 주세요.`
            : "누르면 메일 앱에 작성한 내용이 채워집니다. 보내기를 눌러야 접수됩니다."}
        </p>
      </div>
    </form>
  );
}
