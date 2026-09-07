# Acme Console

Next.js(App Router) + TypeScript + Tailwind v4 + shadcn/ui 기반 콘솔.

```bash
npm run dev     # 개발 서버
npm run build   # 프로덕션 빌드 (타입체크 포함)
npm run lint
```

---

# 디자인 시스템 규칙

**바이브코딩에서 화면이 30개로 늘어나도 한 사람이 만든 것처럼 보이게 하는 유일한 방법은
아래 규칙을 매 화면 지키는 것입니다. 새 화면/컴포넌트를 만들기 전에 이 절을 먼저 읽으세요.**

색상 값, 간격, 폰트 크기를 코드에 직접 써 넣지 마세요. 전부 토큰이 있습니다.
토큰의 단일 소스는 `src/app/globals.css`입니다.

## 1. 색 — 강조색은 하나뿐

| 용도 | 토큰 | 쓰는 곳 |
|---|---|---|
| 배경 | `bg-background` / `bg-card` | 페이지 바닥, 카드 |
| 본문 텍스트 | `text-foreground` | 제목, 본문 |
| 보조 텍스트 | `text-muted-foreground` | 설명, 표 헤더, 캡션, 비활성 |
| 경계 | `border-border` | 카드, 표, 구분선 |
| **강조** | `bg-primary` / `text-primary` | 주 버튼, 활성 내비, 포커스 링 |

- **`primary` 외의 강조색을 새로 만들지 마세요.** 파랑 하나로 갑니다.
- `success` / `warning` / `destructive`는 **상태**를 뜻할 때만 씁니다.
  "예쁘라고" 초록 뱃지를 달지 않습니다. 무지개색 뱃지가 아마추어 티의 1순위입니다.
- 임의의 `text-blue-500`, `bg-gray-100` 같은 Tailwind 팔레트 직접 사용 금지 —
  다크모드에서 전부 깨집니다. 토큰만 쓰면 다크모드는 공짜로 따라옵니다.

### 차트 색
`--chart-1` ~ `--chart-5`를 **1번부터 순서대로** 쓰고, 6개째가 필요하면 색을 늘리지 말고
"기타"로 묶거나 차트를 쪼갭니다. 이 5색은 색각이상(protan/deutan/tritan) 분리도와
명도 대비 검증을 통과한 조합입니다. 값을 바꾸면 검증을 다시 하세요.

- 시리즈가 2개 이상이면 **범례는 항상** 있어야 합니다(색만으로 구분 금지).
- 하나뿐이면 카드 제목이 계열을 설명하므로 범례를 두지 않습니다.
- 축 눈금을 반올림해 값을 왜곡하지 마세요 (2,500 → "3k" 금지).
- y축은 하나만. 스케일이 다른 두 지표는 차트를 나눕니다.

## 2. 간격 — 4의 배수만

Tailwind 스케일(`gap-2`, `p-4`, `space-y-6` …)만 씁니다.
`p-[13px]` 같은 임의값이 한 번 섞이면 그 화면만 미묘하게 어긋나 보입니다.

- 카드 내부 패딩: `px-6`, 세로 `py-6`
- 카드 사이: `gap-4`
- 페이지 섹션 사이: `space-y-6` (`AppShell`이 이미 적용)

## 3. 타이포 — 5단계로 제한

| 역할 | 클래스 |
|---|---|
| 페이지 제목 | `text-xl font-semibold tracking-tight` |
| 카드/섹션 제목 | `font-semibold` (본문 크기) |
| 본문 | 기본 15px |
| 보조 설명 | `text-sm text-muted-foreground` |
| 캡션·표 헤더·메타 | `text-xs text-muted-foreground` |

- 한글은 Pretendard, 라틴/숫자는 Geist가 자동으로 잡습니다(`--font-sans`).
- **숫자가 들어가는 표·지표에는 `tabular` 클래스**를 붙입니다.
  안 붙이면 값이 갱신될 때 자리수가 흔들려 싸구려로 보입니다.
- 금액·수량은 `currency` / `number` 포매터(`src/lib/mock-data.ts`)를 통해 출력합니다.

## 4. 입체감 — 그림자 대신 얇은 보더

- 카드는 `border border-border`. `shadow-lg` 같은 큰 그림자를 카드에 쓰지 않습니다.
- 그림자는 **떠 있는 것**(드롭다운, 다이얼로그, 토스트)에만 `shadow-md` / `shadow-lg`.

## 5. 화면의 4가지 상태를 전부 만든다

이걸 빼먹는 게 아마추어와 프로를 가르는 가장 큰 지점입니다. 목록/데이터 화면은 4개 다 필요합니다.

| 상태 | 쓰는 것 |
|---|---|
| 정상 | 해당 화면 |
| 로딩 | `loading.tsx` + `<Skeleton>` — 스피너 말고 **최종 레이아웃과 같은 골격**으로 |
| 비어 있음 | `<EmptyState>` — "데이터 없음"으로 끝내지 말고 **다음 행동 버튼**을 함께 |
| 에러 | `error.tsx` + `<ErrorState>` — 스택트레이스 노출 금지, **재시도 경로** 제공 |

예시는 `src/app/customers/`(로딩·에러·빈 상태 전부)와 `src/app/reports/`(빈 상태)에 있습니다.

## 6. 접근성 — 나중에 붙이면 늦습니다

- 아이콘만 있는 버튼에는 `aria-label` 필수.
- 폼은 `<Label htmlFor>`로 연결하고, 에러는 `aria-invalid` + **필드 바로 아래** 문구로.
  상단 배너에 에러를 몰아넣지 않습니다.
- 색만으로 정보를 전달하지 않습니다(뱃지는 색 + 텍스트).
- shadcn/ui는 Radix 기반이라 키보드·포커스 트랩·ARIA가 이미 들어 있습니다.
  직접 `<div onClick>`으로 버튼/메뉴를 만들지 마세요.

---

# 코드 구조

```
src/
  app/                 라우트. 페이지는 서버 컴포넌트, 상호작용만 "use client"로 분리
  components/ui/       shadcn/ui 원본 소스 — 자유롭게 고쳐도 됩니다
  components/common/   PageHeader, StatCard, EmptyState, ErrorState …
  components/layout/   AppShell, TopBar, SidebarNav
  components/charts/   차트
  lib/nav.ts           사이드바 정보구조 (여기서만 정의)
  lib/utils.ts         cn()
  lib/mock-data.ts     데모 더미 데이터 — 실제 API 붙일 때 통째로 제거
```

## 새 페이지 추가 절차

1. `src/lib/nav.ts`에 항목 추가
2. `src/app/<경로>/page.tsx` 생성 — `<PageHeader>`로 시작
   (`AppShell`이 사이드바·상단바·최대폭·여백을 이미 잡아주므로 다시 만들지 않습니다)
3. 데이터를 불러오면 `loading.tsx` / `error.tsx` / 빈 상태까지 같이 만듭니다
4. `export const metadata = { title: "..." }` 추가

## 컴포넌트 추가

```bash
npx shadcn@latest add <name>   # 예: sheet, popover, command
```

`components.json`이 이미 설정돼 있습니다. 받은 파일은 `src/components/ui/`에
소스로 들어오니 필요하면 그대로 수정하세요 — 오버라이드 CSS를 쌓지 마세요.

> 참고: 이 저장소를 만든 환경에서는 `ui.shadcn.com` 접근이 차단돼 있어
> 초기 컴포넌트를 CLI 대신 직접 작성했습니다. 네트워크가 열린 환경에서는
> 위 명령이 정상 동작합니다.

---

# Claude Code 플러그인

이 저장소는 [superpowers](https://github.com/obra/superpowers) 플러그인(v6.3.0)을 사용합니다.
`.claude/settings.json`에 마켓플레이스와 플러그인이 선언돼 있어, 이 저장소를 Claude Code로
열면 자동으로 설치·활성화됩니다(수동 설치 불필요).

포함 스킬: brainstorming, writing-plans, executing-plans, test-driven-development,
systematic-debugging, verification-before-completion, requesting/receiving-code-review,
subagent-driven-development, dispatching-parallel-agents, using-git-worktrees,
finishing-a-development-branch, writing-skills.

- 새 기능 작업 전에는 `brainstorming` → `writing-plans` 순서로 설계를 먼저 정리합니다.
- 구현은 `test-driven-development`, 버그는 `systematic-debugging`을 따릅니다.
- 완료 선언 전 `verification-before-completion`으로 빌드·린트를 실제 실행해 확인합니다.

수동 설치가 필요하면:

```bash
claude plugin marketplace add obra/superpowers-marketplace
claude plugin install superpowers@superpowers-marketplace
```
