import MenuApp from "@/components/MenuApp";
import { ToastProvider } from "@/components/Toast";
import { MENUS } from "@/lib/menus";

const FLOATING = ["🍜", "🍣", "🍕", "🌶️", "🍔", "🥟"];

export default function Home() {
  return (
    <ToastProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-cocoa-900 focus:px-4 focus:py-2 focus:font-bold focus:text-white"
      >
        본문으로 건너뛰기
      </a>
      <div className="mx-auto w-full max-w-6xl px-4 pt-6 pb-28 sm:px-6 sm:pt-10 lg:pb-12">
        <header className="relative mb-6 sm:mb-8">
          <div aria-hidden className="pointer-events-none absolute -top-2 right-0 hidden gap-2 text-3xl sm:flex">
            {FLOATING.map((e, i) => (
              <span key={e} className="animate-float" style={{ animationDelay: `${i * 0.35}s` }}>
                {e}
              </span>
            ))}
          </div>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-tomato-700 shadow-sm ring-1 ring-cream-200">
            <span aria-hidden>🎰</span> 메뉴 결정 장애 해결사
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-cocoa-900 sm:text-5xl">
            오늘 뭐 <span className="text-tomato-600">먹지?</span>
          </h1>
          <p className="mt-2 max-w-xl text-base text-cocoa-700 sm:text-lg">
            상황만 알려주세요. 메뉴 {MENUS.length}가지 중에서 지금 딱 맞는 한 끼를 골라 드릴게요.
          </p>
        </header>

        <main id="main" tabIndex={-1} className="focus:outline-none">
          <MenuApp />
        </main>

        <footer className="mt-10 text-center text-xs leading-relaxed text-cocoa-600">
          <p>기록과 찜 목록은 이 기기의 브라우저에만 저장돼요. 서버로 전송되지 않아요.</p>
          <p className="mt-1">맛집 검색은 네이버 지도에서 열려요.</p>
        </footer>
      </div>
    </ToastProvider>
  );
}
