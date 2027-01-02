/**
 * The four things the site leads with, told for someone who does not write
 * software. One sentence on the home page; a four-step picture on its own page.
 *
 * Every figure restates one already in data/experience.ts, data/work.ts or
 * data/projects.ts. Change it there first.
 */
export type SceneId = 'fraud' | 'legacy' | 'health' | 'teaching'

export interface Story {
  slug: string
  scene: SceneId
  /** Background of the panel and the page header. All clear 4.5:1 with white. */
  tone: 'brick' | 'teal' | 'leaf' | 'plum'
  title: string
  /** One sentence. The home page shows nothing else. */
  line: string
  steps: { title: string; line: string }[]
  /** Drawn as dots: `filled` of `total`. */
  results: { filled: number; total: number; headline: string; label: string }[]
  deeper: { href: string; label: string }[]
}

export const stories: Story[] = [
  {
    slug: 'fraud',
    scene: 'fraud',
    tone: 'brick',
    title: 'Quieting false fraud alarms',
    line: 'Banks drown in fraud alerts, so I built AI that clears the false ones and hands people the real ones.',
    steps: [
      { title: 'Alarms pour in', line: 'Every dot is an alert, and most of them are nothing.' },
      { title: 'Simple checks go first', line: 'Fixed rules clear the obvious false alarms before any AI is used.' },
      { title: 'AI writes up the rest', line: 'It groups what is left and points to the evidence for each one.' },
      { title: 'A person decides', line: 'An analyst makes the call, and every step is saved.' },
    ],
    results: [
      { filled: 87, total: 100, headline: 'About 87% fewer', label: 'false alarms' },
      { filled: 40, total: 100, headline: 'About 40% less', label: 'time spent sorting alerts' },
      { filled: 100, total: 100, headline: 'Every one', label: 'of the AI-assisted decisions can be traced' },
    ],
    deeper: [
      { href: '/experience/#jpmc', label: 'The role' },
      { href: '/writing/business-rules-outside-the-model/', label: 'How the rules stay outside the AI' },
    ],
  },
  {
    slug: 'old-software',
    scene: 'legacy',
    tone: 'teal',
    title: 'Rescuing old software',
    line: 'Companies run on code nobody remembers writing, so I build AI helpers that map it, explain it and update it safely.',
    steps: [
      { title: 'A pile of old code', line: 'It still works, but nobody can say how.' },
      { title: 'Draw the map', line: 'The tools read every piece and show what depends on what.' },
      { title: 'Ask before touching', line: 'They propose one change, and a person approves it.' },
      { title: 'Update and prove it', line: 'Each change is rebuilt and tested before anyone relies on it.' },
    ],
    results: [
      { filled: 41, total: 41, headline: '41 business rules', label: 'recovered from one undocumented system' },
      { filled: 31, total: 31, headline: '31 safety controls', label: 'on a single upgrade tool' },
      { filled: 7, total: 7, headline: '7 AI helpers', label: 'each with one job, in the security tool' },
    ],
    deeper: [
      { href: '/projects/mars/', label: 'MARS, for security fixes' },
      { href: '/projects/bootshift/', label: 'BootShift, for upgrades' },
      { href: '/projects/statute/', label: 'Statute, for lost rules' },
    ],
  },
  {
    slug: 'healthcare',
    scene: 'health',
    tone: 'leaf',
    title: 'Safer answers for doctors',
    line: 'I built a hospital assistant that checks its answer against medical knowledge before a doctor ever sees it.',
    steps: [
      { title: 'A doctor asks', line: 'The patient is in the room, so the answer has to be right.' },
      { title: 'Connect the facts', line: 'The patient record is linked to known conditions and medicines.' },
      { title: 'Catch the bad ones', line: 'Suggestions that clash with the facts are taken out.' },
      { title: 'Answer, with reasons', line: 'The doctor sees what it found and where it came from.' },
    ],
    results: [
      { filled: 45, total: 100, headline: '45% fewer', label: 'unsafe recommendations' },
      { filled: 50, total: 100, headline: 'Half', label: 'the review time for doctors' },
      { filled: 91, total: 100, headline: '91% accurate', label: 'at finding the right information' },
    ],
    deeper: [
      { href: '/work/clinical-decision-support-graph-rag/', label: 'The full case study' },
      { href: '/writing/healthcare-llm-production/', label: 'What I learned in healthcare' },
    ],
  },
  {
    slug: 'teaching',
    scene: 'teaching',
    tone: 'plum',
    title: 'Helping people learn',
    line: 'I taught generative AI at the University of North Texas and built students an assistant that always shows its sources.',
    steps: [
      { title: 'One question', line: 'One student is stuck on one thing.' },
      { title: 'A whole class', line: 'Many students get stuck in the same places.' },
      { title: 'It clicks', line: 'The assistant answers from real course material, day or night.' },
      { title: 'Keep sharing', line: 'Now I tell short, true stories on Instagram about people who kept going.' },
    ],
    results: [
      { filled: 88, total: 100, headline: '88 to 92%', label: 'of searches found relevant material' },
      { filled: 40, total: 100, headline: '40 to 45% faster', label: 'answers to repeat questions' },
    ],
    deeper: [
      { href: '/work/academic-research-assistant/', label: 'The full case study' },
      { href: '/experience/#unt-gta', label: 'The role' },
    ],
  },
]

export const getStory = (slug: string) => stories.find((s) => s.slug === slug)
