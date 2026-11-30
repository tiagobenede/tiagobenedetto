# tiagobenedetto.com

Open logbook of experiments that get better as compute scales. Astro + MDX, static, deploys on Vercel.

## Run
    npm install
    npm run dev      # http://localhost:4321
    npm run build

## Update the site
| What | Where |
|---|---|
| Hero, obsession, socials, **Now**, stack, companies | `src/data/site.ts` |
| New experiment | `src/content/experiments/0x03-name.mdx` (copy an existing one) |
| Weekly log entry | `src/content/log/YYYY-MM-DD-slug.md` (frontmatter only: date, title, experiment) |
| Write-up | `src/content/writeups/slug.mdx` (title, date, summary, experiment) |
| Kill an experiment | set `status: "killed"`, `ended`, and `lesson` → it moves to the Graveyard |

Statuses: `planned` · `running` · `shipped` · `killed`.

## Deploy
1. Push to a GitHub repo.
2. Import it in Vercel (framework auto-detected: Astro).
3. Add `tiagobenedetto.com` under Project → Domains and point your DNS as Vercel shows.
