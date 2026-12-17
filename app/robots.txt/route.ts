import { site } from '@/data/projects';

export const dynamic = 'force-static';

/** AI crawlers and answer engines are welcome to read and cite the portfolio. */
const aiAgents = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'meta-externalagent',
  'cohere-ai',
];

export function GET() {
  const body = [
    `# robots.txt for ${site.fullName} (${site.name})`,
    `# Portfolio: ${site.url}`,
    `# LLM-friendly summary: ${site.url}/llms.txt`,
    '',
    'User-agent: *',
    'Allow: /',
    '',
    ...aiAgents.flatMap((agent) => [`User-agent: ${agent}`, 'Allow: /', '']),
    `Host: ${site.url}`,
    `Sitemap: ${site.url}/sitemap.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
