import type { ProjectName } from '@/lib/i18n';
import type { Topic } from '@/lib/topics';

export interface Project {
  name: ProjectName;
  type: string;
  archived: boolean;
  href: string;
  postSlug?: string;
  topics: Topic[];
}

export const projects: Project[] = [
  {
    name: 'rorotify',
    type: 'desktop client',
    archived: false,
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
    href: 'https://github.com/gymynnym/vscode-gitui',
    topics: [
      { slug: 'typescript', name: 'TypeScript' },
      { slug: 'vscode', name: 'VS Code' },
    ],
  },
];
