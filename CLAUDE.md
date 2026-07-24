# daangn-service

당근 디자인 시스템(SEED Design)을 사용하는 React 서비스입니다.

## 스택

- **Vite 8 + React 19 + TypeScript** — 빌드: `npm run build` (tsc -b && vite build), 개발: `npm run dev`
- **Emotion** (`@emotion/react`, `@emotion/styled`) — css prop 사용 가능 (`jsxImportSource: '@emotion/react'`가 vite.config.ts와 tsconfig.app.json에 설정됨. babel 플러그인 불필요)
- **SEED Design** (`@seed-design/react`, `@seed-design/css`, `@seed-design/vite-plugin`)

## SEED Design 규칙

- 컴포넌트 스니펫은 `seed-design/` 디렉토리에 설치됨. import는 `seed-design/ui/{name}` 경로 사용 (tsconfig paths 설정됨)
- 새 컴포넌트 추가: `npx @seed-design/cli@latest add ui:{name}` (존재하지 않는 이름이 하나라도 있으면 전체 실패하니 이름 먼저 확인)
- 컴포넌트 목록/문서: seed-docs MCP 또는 `npx @seed-design/cli@latest docs {name}`
- 색상은 역할 기반 토큰(`--seed-color-fg-*`, `--seed-color-bg-*`, `--seed-color-stroke-*`) 우선 사용
- 타이포는 `--seed-font-size-t{1~10}`, `--seed-line-height-t{n}`, `--seed-font-weight-*` 사용
- 테마는 `index.html`의 `<html data-seed-color-mode data-seed-user-color-scheme>` 속성으로 제어
- SEED 관련 작업 시 `seed-design` 스킬(.agents/skills/seed-design)을 우선 참조

## AI 도구

- **seed-design 스킬**: `.agents/skills/seed-design` — 셋업/컴포넌트/파운데이션/CLI/마이그레이션 가이드
- **seed-docs MCP**: SEED 문서·컴포넌트·아이콘 조회 (`.mcp.json`)
- **seed-design-figma MCP**: Figma 디자인 → React 코드 변환. `FIGMA_PERSONAL_ACCESS_TOKEN` 환경 변수 필요 (REST 방식), 없으면 Figma 플러그인 WebSocket 방식 사용
