# Personal Travel Blog (Astro + GitHub Pages)

A clean, bilingual (中文 / English) editorial travel blog designed to host on **GitHub Pages** for free.

## Features
- Editorial 2-column layout (main story column + right sidebar)
- Bilingual interface toggle (`中文 / EN`) + homepage language filter (`All / 中文 / English`)
- Automatic photo captions from Markdown (`![Caption](/images/photo.jpg)`)
- Categories, tags, related posts (`延伸閱讀`), author bio box, and prev/next navigation
- Built-in client-side search (`/search.json`) and RSS feed (`/rss.xml`)
- Ready-to-enable **Giscus** comments (free, GitHub Discussions) & **Email Subscribe** box (Buttondown / Mailchimp)
- Auto-deploy to GitHub Pages via GitHub Actions

---

## 1. Local Preview / 本機預覽

```bash
npm install
npm run dev
```
Open `http://localhost:4321` in your browser.

---

## 2. Customize Your Blog / 修改網站設定

Edit **`src/site.config.ts`** to set:
- **Blog name & tagline** (`title.zh`, `title.en`)
- **Author name, avatar, and bio**
- **Top navigation categories**
- **Social links**

Also update **`site`** in **`astro.config.mjs`** to your GitHub Pages URL:
```js
site: 'https://<your-username>.github.io',
```

---

## 3. Add a New Travel Post / 新增旅行文章

1. Put your photos in `public/images/<trip-name>/` (recommended: resize to max ~1600px wide).
2. Create a Markdown file in `src/content/posts/<trip-name>.md`:

```markdown
---
title: "[Japan] Hakone Open-Air Museum"
date: 2026-04-12
category: "Travel Guide"
categorySlug: "travel-guide"
tags: ["Japan", "Hakone"]
lang: "zh" # "zh", "en", or "bilingual"
cover: "/images/hakone/cover.jpg"
coverCaption: "Morning view in Hakone"
excerpt: "A short summary shown on the homepage."
---

Write your travel story here...

![Photo caption appears below the image](/images/hakone/view.jpg)
```

---

## 4. Enable Comments & Email Subscribe (Optional)

### Comments (Giscus — Free)
1. In your GitHub repo, go to **Settings → General → Features** and check **Discussions**.
2. Visit [giscus.app](https://giscus.app), enter your repo (`<username>/<username>.github.io`), and copy `repo`, `repoId`, `category`, and `categoryId`.
3. Paste them into `SITE.giscus` in `src/site.config.ts`.

### Email Subscribe
1. Create a free account on [Buttondown](https://buttondown.com) (or Mailchimp).
2. Copy your embed form action URL (e.g., `https://buttondown.com/api/emails/embed-subscribe/yourname`).
3. Paste it into `SITE.newsletter.formAction` in `src/site.config.ts`.

---

## 5. Deploy to GitHub Pages / 發佈到 GitHub Pages

1. Create a public GitHub repository named **`<your-username>.github.io`**.
2. Push this project:
   ```bash
   git init
   git add .
   git commit -m "Initial travel blog"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Wait ~1 minute and visit `https://<your-username>.github.io`.
