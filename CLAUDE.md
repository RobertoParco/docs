# CLAUDE.md

## Project Overview

This is a **Mintlify documentation site** (Mint Starter Kit). It uses the Mintlify framework to generate and host documentation from MDX (Markdown + JSX) files. The site documents a sample Plant Store API and includes guides on using Mintlify itself.

## Repository Structure

```
/
├── docs.json                  # Main Mintlify configuration (theme, navigation, branding)
├── introduction.mdx           # Home page
├── quickstart.mdx             # Quick start guide
├── development.mdx            # Local development guide
├── api-reference/             # API documentation
│   ├── introduction.mdx       # API intro
│   ├── openapi.json           # OpenAPI 3.1.0 spec (Plant Store API)
│   └── endpoint/              # Individual endpoint docs (create, delete, get, webhook)
├── essentials/                # Core documentation guides
│   ├── markdown.mdx           # Markdown syntax
│   ├── code.mdx               # Code blocks
│   ├── images.mdx             # Image embedding
│   ├── navigation.mdx         # Navigation config
│   ├── reusable-snippets.mdx  # Snippet reuse
│   └── settings.mdx           # Global settings
├── images/                    # PNG images (hero, checks)
├── logo/                      # SVG logos (light/dark)
├── snippets/                  # Reusable MDX snippets
│   └── snippet-intro.mdx
└── favicon.svg
```

## Tech Stack

- **Framework**: Mintlify (documentation platform)
- **Content format**: MDX (Markdown + JSX/React components)
- **Configuration**: JSON (`docs.json`)
- **API spec**: OpenAPI 3.1.0 (`openapi.json`)
- **Node.js**: Version 19+ required

## Development Commands

```bash
# Install Mintlify CLI (global)
npm i -g mintlify

# Start local dev server (default port 3000)
mintlify dev

# Start on a custom port
mintlify dev --port 3333

# Check for broken links
mintlify broken-links

# Upgrade from legacy mint.json to docs.json
mintlify upgrade
```

## Key Configuration

- **`docs.json`**: Central configuration file controlling theme, navigation, colors, logos, navbar, footer, and anchors. All navigation and page routing is defined here.
- **`openapi.json`**: OpenAPI specification that powers the auto-generated API reference pages.

## Content Conventions

- All documentation pages are `.mdx` files with YAML frontmatter (`title`, `description`, `icon`, `openapi`)
- MDX components available: `Card`, `CardGroup`, `Accordion`, `AccordionGroup`, `Frame`, `Note`, `Tip`, `Warning`, `Info`, `CodeGroup`, `Tabs`, `LaTeX`
- Reusable content goes in `snippets/` and is imported via `<Snippet file="filename.mdx" />`
- Images are stored in `images/` and referenced with absolute paths (e.g., `/images/hero-light.png`)
- Logos in `logo/` with separate light and dark variants

## Navigation Structure

The site has two top-level tabs configured in `docs.json`:
1. **Guides** — Get Started group + Essentials group
2. **API Reference** — API docs + endpoint examples

Adding a new page requires:
1. Create the `.mdx` file in the appropriate directory
2. Add the page path to the relevant group in `docs.json` under `navigation`

## Deployment

- Commits to the default branch auto-deploy via the Mintlify GitHub App integration
- No CI/CD pipeline files in the repository
- No build step required — Mintlify handles builds on their platform

## Testing & Linting

- No test framework or test files
- No linting or formatting configuration
- Use `mintlify broken-links` to validate internal links
- Recommended: VSCode with MDX extension for syntax highlighting

## Guidelines for Changes

- When adding new pages, always update `docs.json` navigation to include the new page path
- Keep frontmatter consistent with existing pages (title, description, icon fields)
- Use existing MDX components rather than raw HTML
- Follow the existing directory structure: guides in `essentials/`, API docs in `api-reference/endpoint/`
- Image assets go in `images/`, logos in `logo/`, reusable content in `snippets/`
