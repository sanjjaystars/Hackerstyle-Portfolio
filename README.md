# Hackerstyle Portfolio (Next.js + Tailwind + Framer Motion)

A cyberpunk / terminal-inspired portfolio website for **Sanjjay Aroumougam** with:

- dark hacker UI
- terminal boot sequence
- interactive command-driven terminal
- auto-fetched GitHub projects
- animated skills matrix
- matrix rain effect
- floating hacker widgets
- easter egg command
- Vercel-ready deployment

## Live Profiles

- Portfolio: https://portfolio-coral-six-252lqzug0k.vercel.app/
- GitHub: https://github.com/sanjjaystars
- LinkedIn: https://www.linkedin.com/in/sanjjay-aroumougam-43a919382/

## Tech Stack

- **Next.js** (Pages Router)
- **TailwindCSS**
- **Framer Motion**
- **GitHub REST API**

## Folder Structure

```bash
components/
pages/
  api/
utils/
styles/
```

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env.local
```

3. Start dev server:

```bash
npm run dev
```

4. Open:

```bash
http://localhost:3000
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import project in [Vercel](https://vercel.com/new).
3. Set environment variables from `.env.example`.
4. Deploy.

## GitHub API Setup

The projects command and panel fetch repositories via `/api/projects`.

### Required

- `NEXT_PUBLIC_GITHUB_USERNAME` (default: `sanjjaystars`)

### Optional (recommended for higher API limits)

- `GITHUB_TOKEN` (personal access token with public repo read permissions)

Without token, GitHub API rate limits are lower.

## Commands Available

- `help`
- `about`
- `projects`
- `skills`
- `github`
- `linkedin`
- `contact`
- `clear`
- `sudo access` (easter egg)
