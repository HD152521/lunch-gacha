export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "오늘 뭐 먹지 - 메뉴 룰렛",
    short_name: "오늘 뭐 먹지",
    description: "상황에 맞는 메뉴를 룰렛으로 골라주는 점심·저녁 메뉴 추천 서비스",
    start_url: "/",
    display: "standalone",
    background_color: "#fff5e6",
    theme_color: "#d9480f",
    lang: "ko",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
