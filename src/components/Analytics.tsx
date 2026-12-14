"use client";

import Script from "next/script";
import { useEffect } from "react";
import { site } from "@/data/site";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// 구글 애널리틱스 4를 붙이고, data-track 속성이 달린 버튼의 클릭을 센다.
// 예: <a data-track="booking_click" data-track-label="첫 화면">…</a>
// site.ts 의 analytics.ga4Id 가 비어 있으면 아무 일도 하지 않는다.
export default function Analytics() {
  const id = site.analytics.ga4Id;

  useEffect(() => {
    if (!id) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      window.gtag?.("event", el.dataset.track ?? "click", {
        label: el.dataset.trackLabel ?? el.textContent?.trim().slice(0, 40) ?? "",
        page: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [id]);

  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
