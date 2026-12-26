<p align="center">
  <img src="docs/logo.svg" alt="오늘 뭐 먹지? 로고" width="120" height="120">
</p>

<h1 align="center">오늘 뭐 먹지?</h1>

<p align="center">지금 상황에 맞는 한 끼를 룰렛으로 골라 주는 메뉴 추천 웹 서비스</p>

점심·저녁·야식 메뉴가 고민될 때, 지금 상황에 맞는 메뉴를 룰렛으로 골라주는 웹 서비스입니다.
식사 시간·인원·예산·원하는 느낌만 고르면 270가지가 넘는 메뉴 중에서 딱 맞는 한 끼를 뽑아 드려요.

## 주요 기능

- **상황 필터**: 식사 시간(아침/점심/저녁/야식), 인원(혼밥/2인/여럿), 예산(가볍게/보통/플렉스), 원하는 느낌(국물/매운/가벼운/든든한/면/밥), 제외할 종류(한식/중식/일식/양식/분식/아시안/패스트푸드)
  - 처음 방문하면 현재 시간대에 맞춰 식사 시간을 자동으로 골라 둡니다.
- **슬롯머신 룰렛**: 감속하는 릴 애니메이션과 진동 피드백. `prefers-reduced-motion` 사용자는 결과를 즉시 보여 줍니다.
- **결과 카드**: 큰 이모지, 메뉴 이름, 한 줄 코멘트, 태그
  - 다시 뽑기 / 이건 별로(제외하고 다시) / 찜하기 / 근처 맛집 검색(네이버 지도 새 창) / 결과 공유(Web Share API, 미지원 시 클립보드 복사)
- **최근 먹은 것**: '이걸로 먹을래요'를 누르면 최근 10개까지 기록, '최근 3일 먹은 메뉴 빼기' 옵션
- **찜한 메뉴**: 찜한 메뉴는 룰렛에서 조금 더 자주 나오고, '찜한 메뉴 중에서만' 뽑을 수도 있어요.
- **빈 상태 안내**: 조건에 맞는 메뉴가 없으면 이유를 보여 주고, 한 번의 클릭으로 조건을 풀 수 있는 제안을 띄웁니다.
- **오프라인 지원**: 한 번 접속하면 서비스 워커가 화면을 캐시해 오프라인에서도 열립니다(프로덕션 빌드).
- 모든 데이터는 브라우저 `localStorage`에만 저장되며(스키마 버전 관리), 서버·DB·외부 API·환경 변수가 필요 없습니다.

## 기술 스택

- Next.js (App Router) + TypeScript + Tailwind CSS
- lucide-react (아이콘)

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 열면 됩니다.

```bash
npm run build   # 프로덕션 빌드
npm run lint    # 린트
npm test        # 메뉴 데이터 검사(id·이름 중복, 필수 필드, 조합별 후보 수)
```

## Vercel 배포

1. 이 폴더를 GitHub 저장소로 올립니다.
2. [Vercel](https://vercel.com)에서 **Add New → Project → Import**로 저장소를 선택합니다.
3. Framework Preset은 **Next.js**로 자동 감지됩니다. 빌드 설정은 기본값 그대로 두면 됩니다.
4. 환경 변수는 필요 없습니다. **Deploy**를 누르면 끝!

## 폴더 구조

```
app/            레이아웃, 메타데이터, 아이콘, 매니페스트
components/     MenuApp(상태 관리), RoulettePanel, FilterPanel, HistoryPanel, Toast
lib/menus.ts    메뉴 데이터셋 (카테고리·시간·인원·예산·느낌 태그)
lib/filters.ts  필터링, 조건 완화 제안, 가중치 랜덤 선택
lib/storage.ts  localStorage 스토어 (useSyncExternalStore)
public/sw.js    오프라인 캐시용 서비스 워커
tests/          메뉴 데이터 검사 (node --test)
```
