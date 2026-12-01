# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Potential employers and collaborators** deciding whether to work with Josh after his time as Head of Developer Relations at Aztec Labs (May 2022 to July 2026). They need a credible, accurate picture quickly, without a sales pitch.
- **Peers in AI, developer tools, and privacy** who arrive through an essay, a GitHub repository, or a mention, and want to see what Josh is thinking about and building.

## Product Purpose

A personal website that works as an evolving artifact of work, experiments, questions, books, and influences. It is not a résumé, marketing page, or conventional portfolio.

Success means a visitor leaves with a true picture of who Josh is: how he thinks and what he cares about, as well as what he has done. Outreach, essay reads, and project clicks follow from that; they are not optimized for directly.

## Positioning

The site is organized around open inquiry (four active questions) rather than a career narrative. Professional work sits alongside unfinished experiments, books, and personal projects, so the whole person shows. The focus is on how people and AI agents learn, build, and use complex technology together, with a privacy perspective that comes from real zero-knowledge and Aztec work.

## Operating Context

- A single-page homepage (`index.html`) with anchored sections: introduction and Explore contents, `#questions`, `#work`, `#ideas`, `#library`, `#now`, `#about`, `#contact`.
- Essays are Markdown in `_posts/`, rendered by `_layouts/post.html` at `/posts/<slug>/`.
- `llms.txt` gives agents a readable summary of the site; keep it in step with homepage content.
- Visitors often come from a link to one essay or project, not from the homepage.

## Capabilities and Constraints

- Lightweight Jekyll site; the homepage is hand-authored static HTML. Ruby deps pinned in `Gemfile.lock`; no JS package manager or test suite.
- Hosted on Cloudflare Pages (`bundle exec jekyll build`, publishes `_site/`, `main` deploys to joshcrites.com). No Netlify previews.
- Do not add a router, CMS, database, framework, analytics, newsletter, or contact form without asking. Splitting into multiple pages also needs approval.
- Privacy-respecting: no behavioral analytics, session replay, ads, tracking pixels, or unnecessary third-party services.
- Anchor navigation must work without JavaScript.
- The four questions in `#questions` are fixed unless Josh explicitly changes them.

## Brand Commitments

- Name: Josh Crites. Guiding phrase (internal compass): **Seeking high-potential realities.**
- Visible header tagline: **empathic engineering** (replacing "sharing beauty", as of 2026-12-01).
- Voice: direct, reflective, technically literate; concrete nouns and verbs over self-praise. Prefer "I'm exploring", "an experiment in", "currently reading", "developing" when accurate. Avoid corporate language, startup clichés, keyword stuffing, generic AI copy, and repeated "coming soon" labels.
- Aztec role is always past tense. Never describe Josh as currently leading Developer Relations there.
- Fixed spellings: **DreamLens**, **Can't See Past My Shades** (with apostrophe).
- Existing assets: the nounish blockie (`nounish_blockie.svg`), favicon set (`favicon/`), and the layered nature imagery in `assets/` (forest path, orange leaf, header and footer sunset).

## Evidence on Hand

- Published essays in `_posts/`, including the case study "AI-native developer support at Aztec".
- Public repositories and projects listed in `#work` and `llms.txt` (Agent Builder Bench, Aztec MCP server, Claude Code plugin, dev environment, ContextReader, Marginalia, Agentic Wallet, Bank of JubJub, on-device Aztec proving, Can't See Past My Shades, DreamLens).
- Résumé PDF at `assets/josh-crites-resume.pdf`.
- Confirmed fact: led a six-person DevRel team at Aztec.
- Absent, and not to be invented: metrics, outcomes, dates, team sizes beyond the above, testimonials, endorsements.

## Product Principles

1. **A true picture over a persuasive one.** Accuracy and range matter more than impressing anyone; unfinished work is shown as unfinished.
2. **Inquiry is the spine.** Questions organize the site; a book or experiment never becomes a settled belief.
3. **Professional work is credible but doesn't crowd out the rest.** Books, dreams, music, philosophy, and community belong alongside it.
4. **Only real content.** A short, honest section beats artificial completeness; no empty pages or placeholder links.
5. **Lightweight and handmade.** No architecture or dependency is added just to anticipate growth.

## Accessibility & Inclusion

Every change preserves or improves semantic landmarks and heading order, keyboard navigation with visible focus, reduced-motion support, color contrast, readable text at 200% zoom, mobile layout without horizontal scrolling, and meaningful alt text (decorative images use empty `alt`).
