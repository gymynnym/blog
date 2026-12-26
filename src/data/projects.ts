import type { Locale } from '@/lib/i18n';

export interface Project {
  name: string;
  type: string;
  archived: boolean;
  description: Record<Locale, string>;
  href: string;
  postSlug?: string;
  topics: Array<{
    slug: string;
    name: string;
  }>;
}

export const projects: Project[] = [
  {
    name: 'rorotify',
    type: 'desktop client',
    archived: false,
    description: {
      ko: 'Rust와 GPUI로 개발한 네이티브 Spotify 데스크톱 클라이언트입니다. TOML 설정, Vim 스타일 키바인딩, E2EE P2P 그룹 리스닝을 지원합니다.',
      en: 'Native Spotify desktop client built with Rust and GPUI, with TOML configuration, Vim-like keybindings, and E2EE P2P group listening.',
      ja: 'RustとGPUIで構築されたネイティブSpotifyデスクトップクライアントです。TOML設定、Vim風キーバインド、E2EE P2Pグループリスニングに対応しています。',
    },
    href: 'https://github.com/gymynnym/rorotify',
    postSlug: 'rorotify',
    topics: [
      { slug: 'rust', name: 'Rust' },
      { slug: 'gpui', name: 'GPUI' },
      { slug: 'go', name: 'Go' },
    ],
  },
  {
    name: 'avash',
    type: 'cli / github action',
    archived: false,
    description: {
      ko: '설정한 이벤트에 따라 Gravatar 아바타를 자동으로 업데이트하는 Go CLI 프로그램이자 GitHub Action입니다.',
      en: 'Go CLI program and GitHub Action that updates your Gravatar avatar automatically based on configured events.',
      ja: '設定したイベントに応じてGravatarアバターを自動更新するGo CLIプログラムおよびGitHub Actionです。',
    },
    href: 'https://github.com/gymynnym/avash',
    topics: [
      { slug: 'go', name: 'Go' },
      { slug: 'github-actions', name: 'GitHub Actions' },
    ],
  },
  {
    name: 'loghub-me',
    type: 'webservice',
    archived: true,
    description: {
      ko: 'LogHub는 개발자들이 지식을 공유하고, 서로의 경험을 나누는 플랫폼입니다.',
      en: 'LogHub is a platform for developers to share knowledge and experiences with each other.',
      ja: 'LogHubは、開発者が知識を共有し、互いの経験を分かち合うためのプラットフォームです。',
    },
    href: 'https://github.com/loghub-me',
    topics: [
      { slug: 'typescript', name: 'TypeScript' },
      { slug: 'nextjs', name: 'Next.js' },
      { slug: 'kotlin', name: 'Kotlin' },
      { slug: 'spring-boot', name: 'Spring Boot' },
      { slug: 'elysia', name: 'ElysiaJS' },
    ],
  },
  {
    name: 'vscode-gitui',
    type: 'vscode extension',
    archived: false,
    description: {
      ko: 'VS Code 통합 터미널에서 GitUI 또는 Lazygit을 실행하는 확장 프로그램입니다.',
      en: 'A VS Code extension that opens GitUI or Lazygit in the integrated terminal.',
      ja: 'VS Code の統合ターミナルで GitUI または Lazygit を開く拡張機能です。',
    },
    href: 'https://github.com/gymynnym/vscode-gitui',
    topics: [
      { slug: 'typescript', name: 'TypeScript' },
      { slug: 'vscode', name: 'VS Code' },
    ],
  },
];
