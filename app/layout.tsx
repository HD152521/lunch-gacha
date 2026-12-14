import type { Metadata, Viewport } from "next";
import "./globals.css";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const title = "오늘 뭐 먹지? 🎰 메뉴 룰렛";
const description =
  "점심 뭐 먹지, 저녁 뭐 먹지 고민 끝! 시간·인원·예산·원하는 느낌만 고르면 100가지 넘는 메뉴 중에서 룰렛이 딱 골라드려요.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "오늘 뭐 먹지",
  keywords: ["메뉴 추천", "점심 메뉴", "저녁 메뉴", "오늘 뭐 먹지", "메뉴 룰렛", "야식 추천"],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ko_KR",
    siteName: "오늘 뭐 먹지",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  appleWebApp: {
    capable: true,
    title: "오늘 뭐 먹지",
    statusBarStyle: "default",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#d9480f",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full">
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
