# Acme Console

바이브코딩용 프로페셔널 UI 스타터.
Next.js(App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui(Radix) · Recharts.

```bash
npm install
npm run dev     # http://localhost:3000
```

## 들어 있는 것

- **디자인 토큰 세트** — 중립 그레이 + 단일 강조색, 라이트/다크 완비 (`src/app/globals.css`)
- **검증된 차트 팔레트** — 색각이상 분리도·명도 대비 검증 통과한 5색
- **앱 셸** — 사이드바 + 상단바, 모바일 시트 내비, 테마 토글
- **화면 4가지 상태** — 정상 / 로딩(스켈레톤) / 빈 상태 / 에러 경계 예시
- **한글 타이포** — Pretendard(한글) + Geist(라틴·숫자), 표·지표 tabular-nums
- **shadcn/ui 컴포넌트** — button, card, badge, input, label, select, table,
  tabs, dialog, sheet, dropdown-menu, tooltip, avatar, separator, skeleton, sonner

## 예시 화면

| 경로 | 보여주는 것 |
|---|---|
| `/` | 지표 타일 + 시계열 차트(크로스헤어 툴팁) + 표 |
| `/customers` | 필터 + 표 + 빈 상태 + 로딩 스켈레톤 + 에러 경계 |
| `/reports` | 빈 상태 |
| `/settings` | 폼, 인라인 검증, 토스트 |

## 규칙

색·간격·타이포·상태 처리 규칙은 **[AGENTS.md](./AGENTS.md)** 에 있습니다.
Claude Code 등 AI 에이전트가 이 파일을 자동으로 읽어 새 화면에도 같은 규칙을 적용합니다.
