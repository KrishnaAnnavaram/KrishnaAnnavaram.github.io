import { profile } from '@/data/profile'
import { experience, formatRoleDate } from '@/data/experience'
import { caseStudies } from '@/data/work'
import { skillGroups } from '@/data/skills'
import { featuredCertifications } from '@/data/certifications'
import { featured } from '@/lib/projects'
import { getPostMeta } from '@/lib/writing'

export const dynamic = 'force-static'

/**
 * /llms.txt: the site as plain Markdown for language models and AI tools
 * (https://llmstxt.org). Built from the same data the pages render, so it
 * cannot drift from them. No phone number, on purpose; see data/profile.ts.
 */
export function GET() {
  const url = (path: string) => `${profile.siteUrl}${path}`
  const lines: string[] = []

  lines.push(`# ${profile.name}`, '')
  lines.push(`> ${profile.headline}. ${profile.availability}. Based in ${profile.location}.`, '')
  lines.push(profile.intro, '')

  lines.push('## Contact', '')
  lines.push(`- Email: ${profile.socials.email}`)
  lines.push(`- LinkedIn: ${profile.socials.linkedin}`)
  lines.push(`- GitHub: ${profile.socials.github}`)
  // ASCII on purpose: static hosts often serve .txt without a charset.
  lines.push(`- Resume (PDF): ${url(profile.resumeUrl)}`, '')

  lines.push('## Experience', '')
  for (const role of experience) {
    lines.push(`### ${role.title}, ${role.company} (${formatRoleDate(role.start)} to ${role.end ? formatRoleDate(role.end) : 'present'})`, '')
    lines.push(role.summary, '')
    for (const h of role.highlights) lines.push(`- ${h.text}${h.metric ? `: ${h.metric}` : ''}`)
    lines.push('')
  }

  lines.push('## Flagship systems', '')
  for (const p of featured) {
    const link = p.problem ? url(`/projects/${p.slug}/`) : p.github?.url
    lines.push(`- [${p.name}](${link ?? url('/projects/')}): ${p.tagline}`)
  }
  lines.push('')

  lines.push('## Case studies from employment', '')
  for (const c of caseStudies) lines.push(`- [${c.title}](${url(`/work/${c.slug}/`)}) at ${c.context}: ${c.summary}`)
  lines.push('')

  const posts = getPostMeta()
  if (posts.length) {
    lines.push('## Writing', '')
    for (const post of posts) lines.push(`- [${post.title}](${url(`/writing/${post.slug}/`)}) (${post.date}): ${post.excerpt}`)
    lines.push('')
  }

  lines.push('## Skills', '')
  for (const g of skillGroups) lines.push(`- ${g.title}: ${g.items.join(', ')}`)
  lines.push('')

  lines.push('## Education and certifications', '')
  for (const e of profile.education) lines.push(`- ${e.degree}, ${e.institution} (${e.focus})`)
  for (const c of featuredCertifications) lines.push(`- ${c.name}, ${c.issuer}`)
  lines.push('')

  // Static hosts often serve .txt with no charset, so keep the file ASCII.
  const ascii = lines
    .join('\n')
    .replace(/[–—]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .normalize('NFKD')
    .replace(/[^\x00-\x7F]/g, '')

  return new Response(ascii, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
