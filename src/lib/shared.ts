import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Relshift UI';
export const appDescription =
  'Open-source React components, blocks and screens that you and your coding agent can install with one command.';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'krutikmaru',
  repo: 'relshift-ui',
  branch: 'main',
};

export const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
