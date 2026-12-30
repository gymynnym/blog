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
