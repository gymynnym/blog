# gymynnym blog

Astro와 MDX로 만든 정적 블로그입니다.

```sh
mise install
pnpm install
pnpm dev --host
```

## 검색과 AI 에이전트 탐색

글의 검색 설명과 RSS 요약은 MDX의 `description`을 사용합니다. 기존 설명이 `...`으로 끝나는 경우에만 `src/data/post-summaries.ts`에서 해당 글 ID의 요약을 우선 적용합니다.

빌드할 때 `/llms.txt`에 언어별 글 목록, 프로젝트, 시리즈와 RSS 링크를 생성합니다. `/.well-known/ard.json`과 `/.well-known/ai-catalog.json`은 같은 ARD 카탈로그를 제공하며, 사이트맵과 언어별 RSS 주소를 안내합니다.
