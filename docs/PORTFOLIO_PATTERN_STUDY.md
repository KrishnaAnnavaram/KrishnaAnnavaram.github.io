# What 103 well-known portfolio homepages have in common

Study date: 29 November 2026.

## Method

Five parallel research passes fetched each homepage live and recorded the same 15 fields per site: hero type, photo, headline, sections, nav, primary call to action, project format, social proof, writing, résumé link, contact, theme, length and one distinctive choice.

**Sample.** 103 homepages in five groups of about 20. Candidates were chosen because they are widely known and widely cited in their field.

| Group | Sites | Examples |
|---|---|---|
| Well-known software engineers | 21 | Brittany Chiang, Lee Robinson, Josh Comeau, Dan Abramov, Kent C. Dodds |
| AI / ML engineers and researchers | 22 | Karpathy, Chip Huyen, Lilian Weng, Simon Willison, Eugene Yan, Hamel Husain |
| Indie builders and popular template demos | 20 | levels.io, Marc Lou, Zach Leatherman, Swizec Teller |
| Award-winning creative developers | 20 | Bruno Simon, Dennis Snellenberg, Keita Yamada, Olivier Larose |
| Design engineers | 20 | Rauno Freiberg, Paco Coursey, Emil Kowalski, Brian Lovin, Rasmus Andersson |

**Limits.**
- "High traffic" means famous and widely cited. No traffic numbers were measured.
- Fetches return text, not pixels. Visual fields (theme, photo) rely on alt text, meta tags and CSS evidence, so some read "unknown".
- 7 creative sites render only with JavaScript and returned almost nothing. That is itself a finding (pattern 7).
- Eleven candidates failed to fetch (dead domains, 403, 404, 429, TLS errors). Substitutes from the same group replaced them.
- **Most of these people are not job-hunting.** That one fact explains most of the places where a job seeker should deliberately do the opposite (see the conclusion).

## The numbers

| Pattern | Count | Share |
|---|---|---|
| Hero is the name plus one line | 57 / 103 | 55% |
| Hero is a blog post list | 23 / 103 | 22% |
| Hero is a manifesto or statement | 9 / 103 | 9% |
| Hero is interactive or 3D | 3 / 103 | 3% |
| Hero is led by a photo | 2 / 103 | 2% |
| Has writing or a blog | 80 / 103 | 78% |
| Shows a photo of the person anywhere | 36 / 103 | 35% |
| Projects as cards on the homepage | 15 / 103 | 15% |
| Projects as case studies on the homepage | 2 / 103 | 2% |
| Links a résumé or CV | 11 / 103 | 11% |
| Explicit hire-me or work-with-me call to action | ~10 / 103 | ~10% |
| Has a contact form | ~6 / 103 | ~6% |
| Content invisible without JavaScript | 7 / 103 | 7% |

How each group differs:

- **AI / ML (22):** all 22 have writing. 5 link a CV. Credibility comes from named employers, Google Scholar, books, talks and best-paper awards, written as sentences rather than logo walls.
- **Software engineers (21):** 19 have writing and 7 open on a post list. 3 link a résumé. Proof is plain numbers (GitHub stars, readers).
- **Indie builders (20):** the main call to action is "Subscribe". Founders show hard numbers (revenue per product, readers), and some homepages are under 20 words.
- **Creative developers (20):** 7 are JavaScript-only. Their proof is Awwwards badges or client logos and testimonials. Email is the default contact. Only 1 links a résumé.
- **Design engineers (20):** 15 open with just the name, and 15 list projects as plain text rather than cards. None link a résumé, 11 are under 300 words, and the signature is a custom typeface.

## Seven patterns

1. **The name is the headline.** Over half open with the name and one line: who you are, what you do, sometimes where. Value-proposition headlines and taglines are rare, and 3D heroes are almost nonexistent outside Awwwards-style sites.
2. **Writing is the portfolio.** 78% have writing, and among AI/ML practitioners it is 100%. Their credibility comes from explaining things well (Lilian Weng's long reading times, Alammar's "Illustrated" series, Karpathy's talks), not from project cards.
3. **Lists beat cards.** Only 15% show project cards and 2% show case studies on the homepage. The rest use a plain list (name, one line, year) or a separate projects page.
4. **Proof is stated, not decorated.** Employers appear in prose ("OpenAI, Tesla, Stanford"), numbers in plain text ("191,747 readers", "100k+ stars"). Logo walls and testimonials appear mostly on freelance sites selling to clients.
5. **Short beats complete.** Homepages are either very short (under 300 words, the majority among design engineers and founders) or full archives. Almost nobody runs a long, multi-section marketing page.
6. **One human touch, not a costume.** Almost every site has exactly one signature quirk:
   - a version number on the site (Lynn Fisher "v. XIX")
   - a live local clock
   - Karpathy's joke line
   - a sound toggle
   - a guestbook
   - an `llms.txt` file or `.md` copies of pages for AI readers

   The quirk is small and specific; the rest of the page stays plain.
7. **Server-rendered wins.** The 7 JavaScript-only sites show a crawler, a link preview or an AI summariser nothing but a title or a "Loading…" screen. That also hides them from recruiters' tools. Every high-credibility AI/ML site is plain HTML.

## Conclusion: one analysis

**The sites people remember open with a name, prove things with writing and plainly stated facts, list their work instead of decorating it, keep the homepage short, add exactly one personal touch, and render without JavaScript.**

A job seeker should copy all of that, with two deliberate exceptions. These famous sites mostly skip them because their owners are not looking for work:

- **Keep the résumé link and a direct email call to action.** Only 11% of the sample link a résumé and about 10% ask to be hired, because their owners are already employed or selling something else. For someone being screened by recruiters and hiring managers, those are the two most important links on the page.
- **Keep the photo.** Only 35% show a face, and 2% lead with one. A strong, professional photo is therefore a differentiator, not a convention. It also matches what recruiters check first: who this person is.

## How krishnaannavaram.github.io (after-hours redesign) compares

| Pattern | Site today | Verdict |
|---|---|---|
| Name is the headline | Name set very large, with one line underneath | Matches |
| Lists over cards | Systems shown as a list, one row each | Matches |
| Proof stated plainly | Employer in the hero, one measured result per role | Matches |
| Short homepage | 5 sections (was 8) | Matches |
| Server-rendered | Static HTML export; photo is the first paint at 0.38 s | Matches |
| Photo | Photo-led hero (2% of the sample) | Deliberate differentiator |
| Résumé and email call to action | Both in the hero; email in the closing section | Deliberate, right for a job seeker |
| Writing is the portfolio | 2 posts; not on the homepage | **Biggest gap** |
| Third-party proof | AI-102 and AWS certifications appear on the About page only | Gap |
| One human touch | None beyond the photos | Optional |
| Machine-readable copy | Site assistant exists; no `llms.txt` | Cheap win for an AI engineer |

### Recommended next steps, in order

1. **Add a short Writing list to the homepage** (3 latest titles with dates), and write 2–3 more posts from work that already exists. Candidates are the 87% false-positive reduction, or why business rules stay outside the LLM. This is the one pattern every AI/ML site shares.
2. **Put the two certifications in the homepage "Where I studied" chapter.** Rename it to "Education and certifications".
3. **Publish `/llms.txt`**, a plain-text summary of the site for AI readers. Brian Lovin, levels.io and Eugene Yan do this, and it signals fluency for a Generative AI engineer.
4. **Optional:** one small signature touch, such as a "last updated" date or a live Denton local time in the footer.
