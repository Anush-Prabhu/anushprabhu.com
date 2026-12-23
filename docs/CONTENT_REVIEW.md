# Content review — Milestone 5

Status: **reviewed 2026-10-31**: decisions below; only section E (optional extra material) remains open.

Everything on the site must be true and approved by you. This page lists what I drafted, where each fact came from,
the mismatches I found, and the decisions I need. Nothing here is committed or deployed yet.

**How to respond:** reply with item numbers, e.g. "1: B, 2: yes, 5: use option C, approve projects 3–7". Or edit the files
directly; each item names the file.


## Decisions (2026-10-31)

| Item | Decision |
|---|---|
| 1. Guardrailed RAG | Describe the repo accurately (campus-life RAG over r/jhu posts). The research-content RAG stays under Johns Hopkins Medicine experience only. |
| 2. ASA/FTD | Separate project. Not linked to the Jio bullet. |
| 3. APTrust | Keep the resume line; repo stays unread. |
| 4. Featured projects | Keep all seven, current order. |
| B. Headlines | Keep option A for general, security, research and product. |
| 5. Facts line | Graduated: "MS in Security Informatics from Johns Hopkins (May 2026)". |
| 6–7. Copy | "What I work on" and home-page highlights approved. |
| 8–14. Write-ups | All seven approved. ICS-Shield's "Why" paragraph removed. |
| Summaries | New repo-based summaries adopted for the six public projects. |
| 12. WordPress.org | Not listed yet; page says GitHub only. |
| Wording | Keep "Active Directory", "Linux / RHEL", "Proprietor and Founder". |
| LinkedIn | `https://www.linkedin.com/in/anush-prabhu/` confirmed. |

The sections below are the original review notes, kept for reference.

---

## A. Mismatches that need a decision

### 1. Guardrailed RAG: the resume and the linked repo describe different things

- **Resume (project line):** "Built RAG over approved research/site content with grounded retrieval, consistency checks,
  and safe fallbacks for privacy-sensitive use", linking `The-Unofficial-Guide-RAG`.
- **The repo:** a RAG over **11 r/jhu Reddit threads about campus life** (registration, printing, safety…), with grounded
  answers, citations and refusals. It reads like a course project ("Project 1").
- **The research-content RAG** is your Johns Hopkins Medicine job (resume experience bullet). That work isn't public.

A recruiter clicking through would see a different project from the description. Options:

- **A (recommended):** keep both, described accurately. The project page describes the campus RAG (already drafted that
  way). Change its short summary to the one in section C, and keep the research RAG under Johns Hopkins experience only.
- **B:** keep the current wording and remove the repo link.
- **C:** you tell me another repo that holds the research-content work.

### 2. Cisco ASA/FTD scanner: synthetic data, not production logs

The public repo generates **synthetic** ASA/FTD events, labels them with four rules and trains a **Random Forest**. The
draft says so plainly and notes the limit (the model learns the same rules that made the labels). The Jio experience
bullet ("Prototyped a Cisco ASA/FTD log scanner…") stays as on your resume.

- **Question:** is the public notebook the Jio prototype, a public re-implementation of it, or separate? I won't link
  them until you say.

### 3. APTrust is in a private repo

I haven't read or drafted from it. Options: **A** give me two or three sentences to publish, **B** allow me to read the
private repo and draft (nothing private is published without your review), **C** keep the one-line resume wording.

### 4. Which projects to feature

All seven resume projects are on the site. Your GitHub also has CineLog, Mixtape, fitfindr-starter, ecgapp, Portfoliov2
and wallpaper-design (yours), plus `agent-bom`, `pathreview` and `pathreview-ai301-fa26-s1`, which are **forks** and
shouldn't be presented as your own work. Say if you want any added, removed or re-ordered.

---

## B. Headline options (my wording, built only from resume facts)

Pick one per line, or write your own. Files: `apps/web/src/data/profile.ts` (general) and `apps/web/src/data/campaigns.ts`.

| Campaign | A (current) | B | C |
|---|---|---|---|
| General | I secure identity, detection and AI systems, and automate the work around them. | Security engineer who automates identity, detection and compliance work, and builds AI that stays grounded. | I make security controls provable: automated, logged and ready for audit. |
| Security | I build detection pipelines and identity automation that hold up in production. | Detection engineering and IAM automation, from SIEM pipelines to gMSA lifecycle. | From Wazuh pipelines to Kerberos-backed credential rotation, I automate the controls SOC and IAM teams rely on. |
| Research | I work on AI systems that stay grounded in their sources, and on keeping research data private. | Applied AI with guardrails: grounded retrieval, safe fallbacks and privacy-first data handling. | I study how AI can stay grounded in approved sources, and how to keep the data behind it private. |
| Product | I founded and ran a web platforms firm, and I build secure systems from requirements to delivery. | I've run a client delivery business and shipped secure systems inside large organisations. | *(needs your product/PM material, see E)* |

Also my wording, needing your OK:

- **5. "Facts" line** (`profile.ts`): "Finishing an MS in Security Informatics at Johns Hopkins (May 2026). Based in Baltimore. Previously at Bank of America, Jio Platforms and Johns Hopkins Medicine." Is May 2026 still accurate, i.e. finished or upcoming?
- **6. "What I work on"** (`profile.ts`): one paragraph summarising your skills section.
- **7. Home-page highlights** (`experience.json` → `highlight`): one line per role, shortened from your bullets.

---

## C. Project write-ups (drafted from each repo's README, docs and code)

Each project page now has a full write-up with a visible **"Draft write-up… pending review"** note. Read them at
`/projects/<name>` and approve, correct or reject each one. When you approve, the note disappears.

| # | Project | Source used | Things to check |
|---|---|---|---|
| 8 | Guardrailed RAG | README, project structure | See item 1. Title still says "Guardrailed RAG System"; the repo calls it "The Unofficial Guide". |
| 9 | Cisco ASA/FTD | README | See item 2. "The problem" paragraph is my framing, based on your resume's "SOC detection-engineering triage". |
| 10 | Provenance-Guard | README | All facts from README. |
| 11 | TakeMeter | README, evaluation results | States plainly that the zero-shot baseline (0.677) beat the fine-tuned model (0.645). I think that's a strength; confirm you're happy to show it. |
| 12 | Formidable List View | README, two screenshots from the repo | Says "released on GitHub"; I did **not** claim a WordPress.org listing (README says "once approved"). Is it listed now? |
| 13 | ICS-Shield | DOCUMENTATION.md, `ics_compromise_generator.py` | The **"Why" paragraph is my interpretation**, not from the repo. Keep, rewrite or delete. |
| 14 | APTrust | resume line only | See item 3. |

**Proposed short summaries** (shown on the projects list, the resume page and in search results). These would replace
your resume's project lines on the site, so they need your yes:

| Project | Proposed summary |
|---|---|
| Guardrailed RAG | A RAG assistant that answers JHU campus-life questions only from collected student posts, cites its sources and refuses when they don't cover the question. |
| Cisco ASA/FTD | Synthetic ASA/FTD syslog events labelled by four detection rules, with a Random Forest trained to flag them for SOC triage. |
| Provenance-Guard | A service that estimates whether text was written by a person or by AI, with an honest confidence score, reader labels, appeals and an audit log. |
| TakeMeter | Fine-tuned DistilBERT to classify r/cybersecurity certification comments, benchmarked against Llama 3.3 70B zero-shot (which scored higher). |
| Formidable List View | A WordPress plugin that adds a searchable, collapsible outline of every page, section and field to the Formidable Forms builder. |
| ICS-Shield | A Pygame tower-defense game whose side panel streams ICS-style incident logs as the plant's defences fail. |

---

## D. What I verified

- **Experience bullets:** all 14 match your resume word for word. Dates for all five roles match.
- **Small expansions of resume wording:** "AD" shown as "Active Directory"; "Linux/RHEL" as "Linux / RHEL"; "Proprietor &
  Founder" as "Proprietor and Founder". Say if you want the exact original forms.
- **Certifications, education and publication:** match the resume.
- **Links:** every internal link resolves; every GitHub link is a public repo (`apps/web/scripts/check-links.mjs`).
  **Please confirm by hand** that `https://www.linkedin.com/in/anush-prabhu/` is your profile (LinkedIn blocks automated checks).
- **Phone number:** appears nowhere on the site or in the repo.

---

## E. Content I can't create without you

- **Product/PM material** for the product campaign: Prabhu Tech clients (how many, what kinds), decisions you owned,
  outcomes such as launches, revenue or users.
- **Anything on LinkedIn that isn't on the resume:** recommendations, volunteering, newer roles.
- **Demo links or screenshots** for Provenance-Guard (it has a browser demo UI), the RAG app or ICS-Shield, if you'd
  like them shown.
- **A photo**, if you want one on the About page. Not required; the design works without it.

---

## F. Small notes on your repos (not site changes)

- `The-Unofficial-Guide-RAG` README's clone command uses `The-Unofficial-Guide-RAG-.git` (extra hyphen); the real repo has none.
- `TakeMeter` README still has a "TODO: record demo video" section.
- `ICS-Shield` README is a 12-byte placeholder; its real documentation is in `DOCUMENTATION.md`.
