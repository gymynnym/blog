export const locales = ['ko', 'en', 'ja'] as const;
export type Locale = (typeof locales)[number];
export type LanguageLinks = Partial<Record<Locale, string>>;

export const defaultLocale: Locale = 'ko';

const ko = {
  projectsPageDescription:
    'Jimin Park의 Spotify 데스크톱 클라이언트 Rorotify, 아바타 자동화 도구 Avash, VS Code 확장 프로그램과 소스 코드를 소개합니다.',
  postsPageDescription:
    'PostgreSQL 전문 검색, WireGuard 네트워크, 개발 도구와 오픈 소스 프로젝트 구현에 관한 Jimin Park의 기술 글을 최신순으로 확인하세요.',
  topicPageTitle: '{name} 관련 글',
  topicPageDescription: 'Jimin Park의 {name} 관련 글을 최신순으로 정리했습니다. 최근 글은 「{title}」입니다.',
  seriesPageTitle: '{name} 시리즈',
  seriesPageDescription: 'Jimin Park의 기술 연재 「{name}」 전체 글을 첫 편부터 순서대로 읽을 수 있습니다.',
  viewSource: 'GitHub에서 {project} 소스 코드 확인',
  projectDescriptions: {
    rorotify:
      'Rust와 GPUI로 개발한 네이티브 Spotify 데스크톱 클라이언트입니다. TOML 설정, Vim 스타일 키바인딩, E2EE P2P 그룹 리스닝을 지원합니다.',
    avash: '설정한 이벤트에 따라 Gravatar 아바타를 자동으로 업데이트하는 Go CLI 프로그램이자 GitHub Action입니다.',
    'loghub-me': 'LogHub는 개발자들이 지식을 공유하고, 서로의 경험을 나누는 플랫폼입니다.',
    'vscode-gitui': 'VS Code 통합 터미널에서 GitUI 또는 Lazygit을 실행하는 확장 프로그램입니다.',
  },
  posts: '글',
  latestPosts: '최근 글',
  allPosts: '전체 글 목록',
  readPost: '글 읽기',
  backToPosts: '글 목록으로',
  skipToContent: '본문으로 건너뛰기',
  blogDescription:
    'Jimin Park(gymynnym)의 개발 블로그입니다. PostgreSQL 검색, 네트워크, Rust와 Go로 개발한 도구와 오픈 소스 프로젝트 경험을 공유합니다.',
  promptPreset: '예시 질문 선택',
  promptQuestion: '선택한 질문',
  promptActions: '질문 복사 또는 AI에서 열기',
  openInAI: '{platform}에서 질문하기 (새 탭)',
  platformPromptCopied: '질문을 복사했어요. 입력칸이 비어 있으면 붙여넣어 주세요.',
  agentPrompts: [
    { page: 'home', label: '블로그 소개', message: '이 블로그를 읽고, 운영자가 어떤 사람인지 알려줘.' },
    { page: 'posts', label: '관심사', message: '글을 읽고 이 사람의 주요 관심사를 정리해 줘.' },
    { page: 'projects', label: '프로젝트', message: '프로젝트를 분석하고 이 사람이 무엇을 개발하는지 알려줘.' },
    { page: 'posts', label: '추천 글', message: '처음 방문한 사람에게 추천할 글 3개와 그 이유를 알려줘.' },
  ],
  copyPrompt: '복사',
  promptCopySuccess: '질문과 주소를 복사했어요.',
  promptCopyError: '복사하지 못했어요. 질문을 직접 복사해 주세요.',
  clearFilter: '필터 해제',
  feedTitle: 'gymynnym의 블로그',
  projects: '프로젝트',
  contact: '연락처',
  browseByTopic: '토픽별 글 탐색',
  series: '시리즈',
  publishedAt: '게시일',
  updatedAt: '수정일',
  noPosts: '아직 작성된 포스트가 없습니다.',
  noFilterResults: '선택한 조건에 해당하는 항목이 없습니다.',
  previousPost: '이전 글',
  nextPost: '다음 글',
  languages: '언어',
  contents: '목차',
  writtenBy: '작성자:',
  comments: '댓글',
} as const;

export type ProjectName = keyof typeof ko.projectDescriptions;

type Translation<T> = T extends string ? string : { [K in keyof T]: Translation<T[K]> };

export const ui = {
  ko,
  en: {
    projectsPageDescription:
      'Explore Jimin Park’s open-source projects, including the Rorotify Spotify desktop client, Avash avatar automation, and a Git extension for VS Code.',
    postsPageDescription:
      'Browse Jimin Park’s technical posts on PostgreSQL full-text search, WireGuard networking, developer tools, and building open-source software, newest first.',
    topicPageTitle: 'Posts about {name}',
    topicPageDescription: 'Explore Jimin Park’s technical articles about {name}, starting with “{title}”.',
    seriesPageTitle: '{name} series',
    seriesPageDescription:
      'Read Jimin Park’s “{name}” series in order, from the first chapter to the latest installment.',
    viewSource: 'View {project} source on GitHub',
    projectDescriptions: {
      rorotify:
        'Native Spotify desktop client built with Rust and GPUI, with TOML configuration, Vim-like keybindings, and E2EE P2P group listening.',
      avash:
        'Go CLI program and GitHub Action that updates your Gravatar avatar automatically based on configured events.',
      'loghub-me': 'LogHub is a platform for developers to share knowledge and experiences with each other.',
      'vscode-gitui': 'A VS Code extension that opens GitUI or Lazygit in the integrated terminal.',
    },
    posts: 'posts',
    latestPosts: 'Recent posts',
    allPosts: 'View all posts',
    readPost: 'Read post',
    backToPosts: 'Back to posts',
    skipToContent: 'Skip to content',
    blogDescription:
      'Jimin Park (gymynnym) writes about PostgreSQL search, networking, and lessons from building open-source tools with Rust and Go.',
    promptPreset: 'Choose an example question',
    promptQuestion: 'Selected question',
    promptActions: 'Copy question or open in AI',
    openInAI: 'Ask {platform} (opens in a new tab)',
    platformPromptCopied: 'Question copied. If the prompt field is empty, paste it there.',
    agentPrompts: [
      { page: 'home', label: 'About the blog', message: 'Read this blog and tell me about the person behind it.' },
      { page: 'posts', label: 'Interests', message: 'Browse these posts and summarize the author’s main interests.' },
      { page: 'projects', label: 'Projects', message: 'Explore these projects and tell me what this person builds.' },
      {
        page: 'posts',
        label: 'Reading list',
        message: 'Recommend three posts for a first-time visitor and explain why.',
      },
    ],
    copyPrompt: 'Copy',
    promptCopySuccess: 'Question and URL copied.',
    promptCopyError: 'Could not copy. Copy the question manually.',
    clearFilter: 'clear',
    feedTitle: "gymynnym's blog",
    projects: 'projects',
    contact: 'contact',
    browseByTopic: 'Browse by topic',
    series: 'series',
    publishedAt: 'published',
    updatedAt: 'updated',
    noPosts: 'No posts have been published yet.',
    noFilterResults: 'No items match the selected filters.',
    previousPost: 'previous',
    nextPost: 'next',
    languages: 'languages',
    contents: 'contents',
    writtenBy: 'Written by:',
    comments: 'comments',
  },
  ja: {
    projectsPageDescription:
      'Jimin Parkが開発したSpotifyクライアントのRorotify、アバター更新ツールのAvash、VS Code拡張機能とそのソースコードを紹介します。',
    postsPageDescription:
      'PostgreSQLの全文検索、WireGuardのネットワーク、開発ツールやオープンソース開発に関するJimin Parkの技術記事を新着順に掲載しています。',
    topicPageTitle: '{name}に関する記事',
    topicPageDescription: 'Jimin Parkによる{name}の技術記事を新着順に紹介します。最新記事は「{title}」です。',
    seriesPageTitle: '連載「{name}」',
    seriesPageDescription: 'Jimin Parkの技術連載「{name}」の各記事を、第1回から順番に読めます。',
    viewSource: 'GitHubで{project}のソースコードを確認',
    projectDescriptions: {
      rorotify:
        'RustとGPUIで構築されたネイティブSpotifyデスクトップクライアントです。TOML設定、Vim風キーバインド、E2EE P2Pグループリスニングに対応しています。',
      avash: '設定したイベントに応じてGravatarアバターを自動更新するGo CLIプログラムおよびGitHub Actionです。',
      'loghub-me': 'LogHubは、開発者が知識を共有し、互いの経験を分かち合うためのプラットフォームです。',
      'vscode-gitui': 'VS Code の統合ターミナルで GitUI または Lazygit を開く拡張機能です。',
    },
    posts: '記事',
    latestPosts: '最近の記事',
    allPosts: 'すべての記事',
    readPost: '記事を読む',
    backToPosts: '記事一覧へ',
    skipToContent: '本文へスキップ',
    blogDescription:
      'Jimin Park（gymynnym）の開発ブログです。PostgreSQLの検索、ネットワーク、RustやGoを使ったオープンソース開発の経験を紹介します。',
    promptPreset: '質問例を選ぶ',
    promptQuestion: '選択した質問',
    promptActions: '質問をコピー、またはAIで開く',
    openInAI: '{platform}に聞く（新しいタブ）',
    platformPromptCopied: '質問をコピーしました。入力欄が空の場合は貼り付けてください。',
    agentPrompts: [
      { page: 'home', label: 'ブログ紹介', message: 'このブログを読んで、運営者がどんな人なのか教えて。' },
      { page: 'posts', label: '関心のあるテーマ', message: '記事を読んで、この人が関心を持っているテーマをまとめて。' },
      { page: 'projects', label: 'プロジェクト', message: 'プロジェクトを見て、この人が何を作っているのか教えて。' },
      { page: 'posts', label: 'おすすめ記事', message: '初めて訪れた人におすすめの記事を3つ、理由とともに教えて。' },
    ],
    copyPrompt: 'コピー',
    promptCopySuccess: '質問とURLをコピーしました。',
    promptCopyError: 'コピーできませんでした。質問を直接コピーしてください。',
    clearFilter: '解除',
    feedTitle: 'gymynnymのブログ',
    projects: 'プロジェクト',
    contact: 'お問い合わせ',
    browseByTopic: 'トピックから記事を探す',
    series: 'シリーズ',
    publishedAt: '公開日',
    updatedAt: '更新日',
    noPosts: 'まだ投稿がありません。',
    noFilterResults: '選択した条件に該当する項目はありません。',
    previousPost: '前の記事',
    nextPost: '次の記事',
    languages: '言語',
    contents: '目次',
    writtenBy: '著者:',
    comments: 'コメント',
  },
} as const satisfies Record<Locale, Translation<typeof ko>>;

export const languageTags: Record<Locale, string> = {
  ko: 'ko-KR',
  en: 'en-US',
  ja: 'ja-JP',
};

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function formatDate(value: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(languageTags[locale], {
    dateStyle: 'long',
    timeZone: 'Asia/Seoul',
  }).format(value);
}
