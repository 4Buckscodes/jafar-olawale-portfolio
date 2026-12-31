import { projects, site } from '@/data/projects';
import { TECH } from '@/components/TechIcon';

export const dynamic = 'force-static';

const base = site.url;
const url = (path: string) => `${base}${path}`;

function projectEntry(p: (typeof projects)[number]) {
  const stack = p.stack.map((k) => TECH[k].label).join(', ');
  const out: string[] = [];
  out.push(`### ${p.name} — ${p.type} (${p.status})`);
  out.push(`- Page: ${url(`/work/${p.slug}`)}`);
  out.push(`- Summary: ${p.summary}`);
  out.push(`- Context: ${p.context}`);
  out.push(`- Work: ${p.work.join('; ')}`);
  if (p.caseStudy) {
    out.push(`- Principle: “${p.caseStudy.principle}”`);
    out.push(`- How it works: ${p.caseStudy.flow.steps.map((s, i) => `${i + 1}) ${s.title} — ${s.body}`).join(' ')}`);
    out.push(`- Screens: ${p.caseStudy.screens.items.map((s) => s.label).join(', ')}.`);
    out.push(`- Built to hold: ${p.caseStudy.guarantees.items.map((g) => `${g.rule} (${g.how})`).join(' ')}`);
  }
  if (p.snapshot) {
    out.push(`- On the platform: ${p.snapshot.facts.map((f) => `${f.value} ${f.label}`).join('; ')}.`);
    out.push(`- Screens: ${p.snapshot.screens.map((s) => s.label).join(', ')}.`);
  }
  if (p.exploration) {
    out.push(`- Open questions: ${p.exploration.points.map((pt) => `${pt.title} — ${pt.body}`).join(' ')}`);
  }
  out.push(`- Current stage: ${p.stage}. Next: ${p.next}`);
  if (p.caseStudy) out.push(`- Limits: ${p.caseStudy.note.replace(/^Honest limits:\s*/, '')}`);
  if (p.snapshot?.note) out.push(`- Limits: ${p.snapshot.note.replace(/^Honest limits:\s*/, '')}`);
  if (p.link) out.push(`- Live at: ${p.link}`);
  out.push(`- Stack: ${stack || 'Not committed yet — concept on paper'}`);
  return out.join('\n');
}

export function GET() {
  const ventures = projects.filter((p) => p.category === 'Ventures');
  const experiments = projects.filter((p) => p.category === 'Experiments');

  const body = `# ${site.name}

> ${site.fullName} — published as ${site.name} — is an entrepreneur, business builder and technology enthusiast based in Lagos, Nigeria. He works across business, property and technology, turning curious ideas into useful ventures, products and experiences.

Full name: ${site.fullName} (surname ${site.surname}; publishes as ${site.name}).
Location: ${site.location}.
Roles: ${site.role}.
Education: Data Science, University of Lagos (in progress).
Disciplines: Business, Property, Technology, Data.
Portfolio: ${base}
Email: ${site.email}
Curriculum vitae (PDF): ${url(site.cv)}

## Ventures and selected work

${ventures.map(projectEntry).join('\n\n')}

## Experiments and concepts

${experiments.map(projectEntry).join('\n\n')}

## Pages

- [Home](${base}): Introduction, the person behind the projects, selected work, what is in progress right now, the approach, and contact.
- [About](${base}/#about): A multidisciplinary mind working across real estate, entrepreneurship, marketing and digital products.
- [Selected work](${base}/#work): Index of every project with its stage and stack.
- [Right now](${base}/#now): Current chapter — building Kautions, operating HAMLET, exploring software and AI workflows, studying Data Science at the University of Lagos, and growing Abundance Abodes.
- [The approach](${base}/#approach): Start with people; make it useful; keep getting better.
- [Work](${base}/work): Full index of ventures, experiments and concepts.
- [Contact](${base}/#contact): Email ${site.email} or reach out on the channels below.
- [Curriculum vitae](${url(site.cv)}): One-page PDF CV.

## Elsewhere

${site.socials.map((s) => `- [${s.label}](${s.href})`).join('\n')}

## Optional

- [Sitemap](${url('/sitemap.xml')})
- [robots.txt](${url('/robots.txt')})
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
