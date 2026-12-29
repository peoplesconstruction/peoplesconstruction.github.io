# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Business website for **BCCA Peoples Construction LTD**, a Vancouver-area landscaping and construction company (est. 2009). Hosted on GitHub Pages at peoplesconstructionltd.com.

## Development Commands

```bash
# Install dependencies
bundle install

# Serve locally with live reload
bundle exec jekyll serve

# Build for production
bundle exec jekyll build
```

No tests, linting, or build pipeline — this is a static Jekyll site deployed automatically by GitHub Pages on push to `main`.

## Architecture

**Static site generator:** Jekyll via the `github-pages` gem. No custom plugins (GitHub Pages restriction).

**Bilingual structure (English/Chinese):** Every page exists in both `/en/` and `/zh/` with mirrored file names. Pages link to their counterpart via front matter fields `zh_pair` / `en_pair`, which power `<link rel="alternate" hreflang="...">` tags and the language switcher in the header. The root `index.html` redirects to `/en/`.

**Layouts and includes:**
- `_layouts/default.html` — base layout with LocalBusiness structured data in both languages, Google Fonts, and shared CSS/JS
- `_layouts/page.html` — extends default, selects page includes and sets the banner image
- `_includes/header.html` — nav with language-conditional links; active state set by `page.nav` front matter
- `_includes/footer.html`

**Data-driven content (`_data/`):**
- `services_en.yml` / `services_zh.yml` — service slugs, labels, images, descriptions and line items
- `gallery_en.yml` / `gallery_zh.yml` — photo gallery entries (`src`, `alt`, `caption`, `group`, optional `progress`) used on portfolio and home pages
- `contact.yml` — shared contact info (phone numbers differ by language)

**Static assets:**
- `assets/css/main.css` — single stylesheet, CSS custom properties for theming (navy `--ink: #032f4c`, green `--green: #1c503b`, white `--paper` and grey `--stone`)
- `assets/js/main.js` — mobile menu, contact click tracking, homepage slider, gallery filters and photo viewer
- `assets/images/` — organized by page (home/, services/, contact/, gallery/)
- `_includes/icon.html` — inline SVG icons selected by name, including service slugs

**Key front matter fields for pages:** `layout`, `title`, `description`, `lang` (en/zh), `nav` (home/services/portfolio/about/contact), `zh_pair`/`en_pair` (path to language counterpart).

## Content Conventions

- When adding a new page, create both `/en/` and `/zh/` versions with matching `zh_pair`/`en_pair` front matter
- Services are data-driven — edit `_data/services_en.yml` and `_data/services_zh.yml`, not the HTML templates
- Service detail pages in `en/services/` and `zh/services/` use `service:` to select a service by slug.

## Adding gallery photos

1. Save the full-size original as `assets/images/gallery/<name>.jpg`. Use lowercase `.jpg` because the templates replace that exact suffix to locate WebP files.
2. Make a 760px-wide thumbnail at `assets/images/thumbs/<name>.webp`. The gallery displays this file and opens the original JPEG in the viewer.
3. Add the entry in the same position in both gallery YAML files. Set `src` to `/assets/images/gallery/<name>.jpg`, translate `alt` and `caption`, and set `group` to the matching service slug (for example, `paving`). The portfolio filters and service detail galleries match this slug.
4. Put completed projects first. Append construction photos with `progress: true` at the end because the first such entry starts the “On site” section.
5. The homepage features the first six entries. Its slider also requires full-size `assets/images/gallery/<name>.webp` copies of the first two. Check these files when reordering the gallery.

For an interior page banner with `photo: <name>`, provide both the thumbnail and the full-size gallery WebP. Check the width descriptor in `_layouts/page.html` against the full-size image. The homepage hero uses `assets/images/home/hero.webp` and `assets/images/thumbs/hero.webp` separately.
