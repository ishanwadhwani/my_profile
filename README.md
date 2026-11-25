# ishanwadhwani.vercel.app

Personal site of Ishan Wadhwani. Next.js 16, React 19, Tailwind CSS 4, TypeScript (strict, no `any`).

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm lint       # eslint, no-explicit-any is an error
pnpm typecheck
```

## Where things live

| Folder | What is in it |
| --- | --- |
| `content/` | All copy and data. Edit these files to change the site. No text is hard-coded in components. |
| `content/projects.ts` | Projects and case studies. Set `live: ""` to show the "live link soon" placeholder. |
| `content/certs.ts` | Certifications. Add the Credly links in `verifyUrl`. |
| `components/ui/` | Base components with Tailwind variants (`cva`): Button, Badge, Card, Chip, Input, Field, Section, Container, Kbd, TextLink. |
| `components/layout/` | Header, footer, mobile menu, theme switcher, command menu (Ctrl K), providers. |
| `components/home/` | Home page sections. |
| `components/work/` | Project card, work browser with filters. |
| `components/shared/` | Small pieces used in many places (Reveal, ScreenshotFrame, ProjectLinks, StackList). |
| `app/globals.css` | Design tokens and the three themes: Paper, Graphite, Phosphor. |
| `app/fonts/` | Self-hosted fonts: Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono. |

## Using the components

```tsx
<Button>Primary</Button>
<Button variant="outline" size="lg">Outline</Button>
<Button asChild variant="secondary"><Link href="/work">As a link</Link></Button>
<Badge variant="accent">New</Badge>
<Card variant="elevated" padding="lg" interactive>...</Card>
```

Colours always come from tokens (`bg-surface`, `text-muted`, `border-line`, `text-accent`), so every component works in all themes.

## Hero switch

`/?for=building` opens the site in "building something" mode (client view). `/?for=hiring` opens the recruiter view. Handy for links in proposals and job applications.

## Contact form

Set either SendGrid or SMTP in Vercel environment variables:

```
SENDGRID_API_KEY=...        # or
SMTP_HOST=... SMTP_PORT=587 SMTP_USER=... SMTP_PASS=...
CONTACT_TO=iwadhwani029@gmail.com    # optional
CONTACT_FROM=verified@sender.com     # optional, must be a verified sender
```

## Old files to delete

The v1 files below are no longer used and are excluded from the build. Delete them when convenient (PowerShell, from the project folder):

```powershell
Remove-Item -Recurse -Force components\About, components\Contact, components\Experience, components\Footer, components\Hero, components\MobileDivider, components\Navbar, components\Project, components\ProjectModal, components\ScrollProgress, components\SectionDivider, components\Skills, utils
Remove-Item -Force app\head.tsx, tailwind.config.js, public\sitemap.xml, public\screens\placeholder.png
```

After deleting `public\sitemap.xml`, the sitemap is generated from `app/sitemap.ts`. Then remove the legacy entries from `exclude` in `tsconfig.json` and `globalIgnores` in `eslint.config.mjs`.
