# gymynnym blog

Astro와 MDX로 만든 정적 블로그입니다.

```sh
mise install
pnpm install
mise run astro:dev --host
```

## 개발 태스크

| 명령                             | 동작                                |
| -------------------------------- | ----------------------------------- |
| `mise run astro`                 | Astro CLI에 인수 전달               |
| `mise run astro:dev`             | 백그라운드 개발 서버 시작           |
| `mise run astro:build`           | 정적 사이트 빌드                    |
| `mise run astro:preview`         | 빌드 결과 미리보기                  |
| `mise run prettier:format:check` | 코드 서식 검사                      |
| `mise run prettier:format:fix`   | 코드 서식 자동 수정                 |
| `mise run mdx:check`             | 한국어와 일본어 글의 강조 구문 검사 |
| `mise run mdx:fix`               | 강조 구문에 필요한 공백 자동 추가   |

## 검색과 AI 에이전트 탐색

글의 검색 설명과 RSS 요약은 MDX의 `description`을 사용합니다. 기존 설명이 `...`으로 끝나는 경우에만 `src/data/post-summaries.ts`에서 해당 글 ID의 요약을 우선 적용합니다.

빌드할 때 `/llms.txt`에 블로그 소개, 언어별 최근 글과 전체 글 목록, 프로젝트, RSS 링크, 사이트맵 링크를 생성합니다. `/.well-known/ard.json`과 `/.well-known/ai-catalog.json`은 같은 ARD 카탈로그를 제공하며, 사이트맵과 언어별 RSS 주소를 안내합니다.
