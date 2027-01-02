export interface NavItem {
  href: string
  label: string
  /** Shown in the command palette to disambiguate. */
  hint: string
}

/**
 * Plain words, in the order a first-time visitor cares about. Projects is the
 * technical surface; Writing is linked from the footer and the palette so the
 * bar stays at five.
 */
export const navItems: NavItem[] = [
  { href: '/stories/', label: 'What I do', hint: 'Four things, in pictures' },
  { href: '/experience/', label: 'Journey', hint: 'From India to Texas' },
  { href: '/about/', label: 'About me', hint: 'Photos and beliefs' },
  { href: '/projects/', label: 'Projects', hint: 'The technical detail' },
  { href: '/contact/', label: 'Contact', hint: 'Say hello' },
]

export const writingLink: NavItem = { href: '/writing/', label: 'Writing', hint: 'Essays on building AI' }
