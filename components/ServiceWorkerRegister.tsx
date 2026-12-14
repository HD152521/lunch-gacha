"use client";

import { useEffect } from "react";

/** 한 번 로드한 뒤에는 오프라인에서도 열리도록 서비스 워커를 등록한다 (프로덕션 전용). */
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

    const register = async () => {
      try {
        await navigator.serviceWorker.register("/sw.js", { scope: "/" });
        const reg = await navigator.serviceWorker.ready;
        // 이미 받아온 정적 파일을 캐시에 담아 첫 방문 직후부터 오프라인 대응
        const urls = performance
          .getEntriesByType("resource")
          .map((e) => e.name)
          .filter((u) => u.startsWith(window.location.origin));
        reg.active?.postMessage({ type: "CACHE_URLS", urls: [window.location.href, ...urls] });
      } catch {
        // 서비스 워커를 쓸 수 없어도 앱은 정상 동작
      }
    };

    if (document.readyState === "complete") void register();
    else window.addEventListener("load", () => void register(), { once: true });
  }, []);

  return null;
}
