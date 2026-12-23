import type { ReactNode } from 'react';

import { asMarkdown, md } from 'fumadocs-core/server';

import { getCanonicalUrl, siteUrl } from '@/lib/site';
import { source } from '@/lib/source';

export const collapseBlankLines = (text: string) => {
  return `${text
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()}\n`;
};

const toCodeFence = (lang: string, code: string) => {
  return `\`\`\`${lang}\n${code.trimEnd()}\n\`\`\``;
};

const DemoPreview = ({ code, lang }: { code?: string; lang?: string }) => {
  if (!asMarkdown() || !code) return null;

  return toCodeFence(lang || 'ts', code);
};

const Callout = async ({
  type,
  children
}: {
  type?: string;
  children?: ReactNode;
}) => {
  if (!asMarkdown()) return null;

  const body = (await md`${children}`).trim();

  return body ? `> **${type || 'info'}:** ${body}` : null;
};

const markdownProps = { components: { DemoPreview, Callout } };

const polishLLMMarkdown = (markdown: string) => {
  return markdown
    .replace(/^(#{1,6}\s.+?)\s*\[#[^\]]+\]\s*$/gm, '$1')
    .replace(/\]\((\/docs\/[^)#]+)(#[^)]*)?\)/g, (_match, path, hash = '') => {
      return `](${siteUrl}${path}${hash ?? ''})`;
    });
};

export const getLLMText = async ({
  slugs,
  url: pageUrl
}: (typeof source)['$inferPage']) => {
  const { data } = source.getPage(slugs, { props: markdownProps });
  const processed = await data.getText('processed');
  const body = collapseBlankLines(polishLLMMarkdown(processed));
  const description = data.description?.trim();
  const lead = description ? `${description}\n\n` : '';
  const url = getCanonicalUrl(pageUrl);

  return collapseBlankLines(`# ${data.title} (${url})\n\n${lead}${body}`);
};
