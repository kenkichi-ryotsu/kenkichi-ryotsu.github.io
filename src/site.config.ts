export const SITE = {
  // Change these whenever you decide on your blog name
  title: {
    en: 'Wanderlog',
    zh: '旅途手記',
  },
  tagline: {
    en: 'Travel Notes & Stories',
    zh: '旅行紀錄與生活筆記',
  },
  description: {
    en: 'A personal bilingual travel journal recording journeys, trains, cities, and food around the world.',
    zh: '記錄世界各地的旅程、鐵道、城市散步與飲食記憶的雙語個人旅行日誌。',
  },
  defaultLang: 'zh' as 'zh' | 'en',
  url: 'https://kenkichi-ryotsu.github.io',

  // Author details (shown in post metadata & Author Bio box)
  author: {
    name: 'Your Name',
    avatar: '/images/avatar.svg',
    bio: {
      en: 'Hi! This is my personal travel journal recording trips, food, and everyday discoveries. Please credit the source if sharing photos or excerpts.',
      zh: 'Hi，這裡是我的個人旅行紀錄網站，分享旅途中的風景、美食與心得。如果喜歡文章或照片，轉載請註明出處。',
    },
  },

  // Top navigation menu (links to category pages or static pages)
  nav: [
    { key: 'home', href: '/', label: { en: 'HOME', zh: '首頁' } },
    { key: 'travel', href: '/category/travel-guide', label: { en: 'TRAVEL GUIDE', zh: '旅行筆記' } },
    { key: 'rail', href: '/category/rail-and-road', label: { en: 'RAIL & ROAD', zh: '鐵道與公路' } },
    { key: 'food', href: '/category/food-and-culture', label: { en: 'FOOD & CULTURE', zh: '美食與文化' } },
    { key: 'about', href: '/about', label: { en: 'ABOUT', zh: '關於' } },
  ],

  // Social links (leave empty string "" to hide an icon)
  social: {
    instagram: 'https://instagram.com/yourhandle',
    twitter: 'https://x.com/yourhandle',
    facebook: 'https://facebook.com/yourhandle',
    email: 'mailto:hello@example.com',
  },

  // Email newsletter subscription (works with Buttondown, Mailchimp, Substack, etc.)
  // Example for Buttondown: formAction: 'https://buttondown.com/api/emails/embed-subscribe/YOUR_USERNAME'
  newsletter: {
    enabled: true,
    formAction: '', // Paste your Buttondown / Mailchimp form action URL here
    emailFieldName: 'email',
  },

  // Comments via Giscus (free, powered by GitHub Discussions)
  // Configure at https://giscus.app and paste your values below
  giscus: {
    enabled: true,
    repo: '', // e.g. 'kenkichi-ryotsu/kenkichi-ryotsu.github.io'
    repoId: '',
    category: 'Announcements',
    categoryId: '',
    mapping: 'pathname',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'top',
    theme: 'light',
    lang: 'zh-TW',
  },
};
