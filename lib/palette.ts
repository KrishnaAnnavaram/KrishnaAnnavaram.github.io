import type { PaletteItem } from '@/components/layout/CommandPalette'
import { navItems, writingLink } from '@/data/nav'
import { caseStudies } from '@/data/work'
import { visibleProjects } from '@/data/projects'
import { stories } from '@/data/stories'
import { experience } from '@/data/experience'
import { archive } from '@/data/archive'
import { getPostMeta } from '@/lib/writing'

/**
 * Built on the server so the client bundle carries labels and hrefs only, 
 * not case-study prose or README text.
 */
export function buildPaletteIndex(): PaletteItem[] {
  return [
    ...[...navItems, writingLink].map((n) => ({ href: n.href, label: n.label, group: 'Page', hint: n.hint })),
    ...stories.map((s) => ({ href: `/stories/${s.slug}/`, label: s.title, group: 'Story', hint: s.line })),
    ...visibleProjects.map((p) => ({
      href: p.problem ? `/projects/${p.slug}/` : '/projects/',
      label: p.name,
      group: 'Project',
      hint: p.tagline,
    })),
    ...caseStudies.map((c) => ({
      href: `/work/${c.slug}/`,
      label: c.title,
      group: 'Case study',
    })),
    ...experience.map((r) => ({
      href: `/experience/#${r.id}`,
      label: `${r.title}: ${r.company}`,
      group: 'Role',
    })),
    ...getPostMeta().map((p) => ({
      href: `/writing/${p.slug}/`,
      label: p.title,
      group: 'Writing',
    })),
    ...archive.map((e) => ({
      href: `/projects/?q=${encodeURIComponent(e.repo)}#archive`,
      label: e.repo,
      group: 'Earlier work',
      hint: e.tagline,
    })),
  ]
}
