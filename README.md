<h1 align="center">haijeploeg.nl</h1>

<p align="center">
  <b>I build the roads other engineers ship on, and write down what I learn doing it.</b><br>
  The personal site of Haije Ploeg: posts, talks, and a career drawn as a git graph.<br>
  Static Astro, deployed to GitHub Pages on every push to <code>main</code>.
</p>

<p align="center">
  <a href="https://github.com/haijeploeg/haijeploeg.nl/actions/workflows/pages.yml"><img alt="Deploy" src="https://img.shields.io/github/actions/workflow/status/haijeploeg/haijeploeg.nl/pages.yml?branch=main&label=deploy&style=flat-square&color=ffa020&labelColor=1c1d21"></a>
  <a href="https://astro.build"><img alt="Built with Astro" src="https://img.shields.io/badge/built_with-Astro-ffa020?style=flat-square&labelColor=1c1d21"></a>
  <a href="https://github.com/haijeploeg/haijeploeg.nl/commits/main"><img alt="Last commit" src="https://img.shields.io/github/last-commit/haijeploeg/haijeploeg.nl?style=flat-square&color=ffa020&labelColor=1c1d21"></a>
</p>

<p align="center">
  <a href="https://haijeploeg.nl"><b>cd haijeploeg.nl »</b></a>
  ·
  <a href="https://haijeploeg.nl/writing/">Writing</a>
  ·
  <a href="https://haijeploeg.nl/talks/">Talks</a>
  ·
  <a href="https://haijeploeg.nl/rss.xml">RSS</a>
</p>

```console
$ whoami
Haije Ploeg, platform engineer @ Warpnet
$ ls
writing/  talks/  about/  rss.xml
$ cat README.md | head -n 1
You are here.
```

<p align="center">
  <a href="#how-its-built">How it's built</a>
  ·
  <a href="#where-things-live">Where things live</a>
  ·
  <a href="#run-it-locally">Run it locally</a>
  ·
  <a href="#ship-it">Ship it</a>
  ·
  <a href="#about">About</a>
</p>

## How it's built

This repository is my personal site: what I write about platform engineering, the talks I give, and a CV.
Content is Markdown in content collections; Astro turns it into static HTML at build time.

- **No client framework:** the only JavaScript is small inline scripts for the theme toggle, the shell on
  the home page and the "Expand all" on the about page. Everything still works without it.
- **Generated cards:** `src/card.ts` renders `/writing/<slug>/card.png` for every post: its first code
  block, or its section headings when it has none. Posts with a `cover` use that instead.
- **The career as `git log --graph`:** `src/components/Timeline.astro` draws roles as commits. Client
  assignments (`via: Warpnet`) sit on a side branch off the employer's line.

## Where things live

```text
src/
├── content/
│   ├── posts/      posts in Markdown, images in posts/images/
│   ├── talks/      one file per talk, frontmatter only
│   └── cv/         one file per role, the body is what opens under it
├── about.md        the README panel on /about/
├── assets/         profile.jpg (or .png, .webp, .avif)
├── site.ts         name, bio, links, navigation
└── card.ts         link-preview cards
public/
├── styles/         tokens.css (colours, spacing) and site.css
└── CNAME           the custom domain for GitHub Pages
```

<details>
<summary><b>Post frontmatter</b></summary>

```yaml
---
title: From CVE counts to a daily to-do list
description: One or two sentences, used as the lead and in link previews.
date: 2026-11-16
topic: Security
# optional
cover: ./images/cover.png       # shown above the post and in link previews
coverAlt: What the image shows  # required with cover
cardFile: values.yaml           # file name on the generated card
draft: true                     # hide from the site
---
```

</details>

## Run it locally

Install [Node.js](https://nodejs.org) 22.23 or newer (CI uses Node 24), then:

```sh
npm ci && npm run dev
```

The site runs at [localhost:4321](http://localhost:4321). `npm run build` writes the static site to `dist/`.
A new frontmatter field not showing up? Clear the content cache with `rm -f .astro/data-store.json` and restart.

## Ship it

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs on every push to `main`:

1. check out the repository,
2. `npm ci` and `npm run build`,
3. upload `dist/` as the Pages artifact,
4. deploy it to GitHub Pages.

Pull requests run [`.github/workflows/ci.yml`](.github/workflows/ci.yml), which only checks that the site builds.

<details>
<summary><b>One-time setup: Pages and the custom domain</b></summary>

1. Settings > Pages > Source: **GitHub Actions**.
2. Set `haijeploeg.nl` as the custom domain (it matches `public/CNAME`), and point DNS at GitHub Pages:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
   | CNAME | `www` | `haijeploeg.github.io` |

3. Once the certificate is issued, tick **Enforce HTTPS**.

</details>

## About

<img src="src/assets/profile.jpg" width="96" height="96" alt="Haije Ploeg" align="left">

**Haije Ploeg** is a platform engineer at Warpnet, currently running a Kubernetes platform of 85+ RKE2
clusters for DICTU. Before that: OpenShift through GitOps at DUO, hypervisors at KPN, and a lot of Linux.
Co-organiser of Cloud Native Groningen.

<a href="https://haijeploeg.nl/about/"><b>More on the site »</b></a>
·
<a href="https://linkedin.com/in/haije">LinkedIn</a>
·
<a href="https://github.com/haijeploeg">GitHub</a>

<br clear="left">

---

<p align="center"><sub><code>$ exit</code> · Made by <a href="https://github.com/haijeploeg">Haije Ploeg</a> · © 2026</sub></p>
