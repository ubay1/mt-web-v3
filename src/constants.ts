import { notesId } from './data/notes/id-data';
import { notesEn } from './data/notes/en-data';
import { learnId } from './data/learn/id-data';
import { learnEn } from './data/learn/en-data';

export const NAV_LINKS = [
  { name: 'nav.home', href: '/' },
  { name: 'nav.projects', href: '/projects' },
  { name: 'nav.portfolio', href: '/portfolio' },
  { name: 'nav.learn', href: '/learn' },
];

export const NOTES = [
  {
    id: 'intro-modern-web',
    date: '2024-03-20',
    tags: ['Web', 'Architecture'],
    title: { id: notesId['intro-modern-web'].title, en: notesEn['intro-modern-web'].title },
    content: { id: notesId['intro-modern-web'].content, en: notesEn['intro-modern-web'].content }
  },
  {
    id: 'mastering-tailwind',
    date: '2024-04-05',
    tags: ['CSS', 'Design'],
    title: { id: notesId['mastering-tailwind'].title, en: notesEn['mastering-tailwind'].title },
    content: { id: notesId['mastering-tailwind'].content, en: notesEn['mastering-tailwind'].content }
  },
  {
    id: 'full-stack-mentality',
    date: '2024-04-10',
    tags: ['Career', 'Mindset'],
    title: { id: notesId['full-stack-mentality'].title, en: notesEn['full-stack-mentality'].title },
    content: { id: notesId['full-stack-mentality'].content, en: notesEn['full-stack-mentality'].content }
  },
  {
    id: 'typescript-best-practices',
    date: '2024-04-15',
    tags: ['Code', 'Development'],
    title: { id: notesId['typescript-best-practices'].title, en: notesEn['typescript-best-practices'].title },
    content: { id: notesId['typescript-best-practices'].content, en: notesEn['typescript-best-practices'].content }
  },
  {
    id: 'performance-optimization',
    date: '2024-04-22',
    tags: ['Performance', 'React'],
    title: { id: notesId['performance-optimization'].title, en: notesEn['performance-optimization'].title },
    content: { id: notesId['performance-optimization'].content, en: notesEn['performance-optimization'].content }
  },
  {
    id: 'clean-architecture',
    date: '2024-05-01',
    tags: ['Architecture', 'Backend'],
    title: { id: notesId['clean-architecture'].title, en: notesEn['clean-architecture'].title },
    content: { id: notesId['clean-architecture'].content, en: notesEn['clean-architecture'].content }
  }
];

export const LEARNS = [
  {
    id: 'web-lanjutan',
    track: 'web-lanjutan',
    date: '2026-12-03',
    tags: ['Web', 'HTTP', 'Caching', 'Performance'],
    title: { id: learnId['web-lanjutan'].title, en: learnEn['web-lanjutan'].title },
    description: { id: learnId['web-lanjutan'].description, en: learnEn['web-lanjutan'].description },
    lessons: learnId['web-lanjutan'].lessons.map((lesson, idx) => ({
      id: lesson.id,
      title: { id: lesson.title, en: learnEn['web-lanjutan'].lessons[idx]?.title },
      content: { id: lesson.content, en: learnEn['web-lanjutan'].lessons[idx]?.content }
    }))
  },
  {
    id: 'pwa-mastery',
    track: 'pwa',
    date: '2026-12-01',
    tags: ['PWA', 'Web', 'Frontend'],
    title: { id: learnId['pwa-mastery'].title, en: learnEn['pwa-mastery'].title },
    description: { id: learnId['pwa-mastery'].description, en: learnEn['pwa-mastery'].description },
    lessons: learnId['pwa-mastery'].lessons.map((lesson, idx) => ({
      id: lesson.id,
      title: { id: lesson.title, en: learnEn['pwa-mastery'].lessons[idx]?.title },
      content: { id: lesson.content, en: learnEn['pwa-mastery'].lessons[idx]?.content }
    }))
  },
  {
    id: 'security-mastery',
    track: 'security',
    date: '2026-08-23',
    tags: ['Security', 'Bug Hunting', 'Web'],
    title: { id: learnId['security-mastery'].title, en: learnEn['security-mastery'].title },
    description: { id: learnId['security-mastery'].description, en: learnEn['security-mastery'].description },
    lessons: learnId['security-mastery'].lessons.map((lesson, idx) => ({
      id: lesson.id,
      title: { id: lesson.title, en: learnEn['security-mastery'].lessons[idx]?.title },
      content: { id: lesson.content, en: learnEn['security-mastery'].lessons[idx]?.content }
    }))
  },
  {
    id: 'big-o',
    track: 'big-o',
    date: '2026-08-22',
    tags: ['Algoritma'],
    title: { id: learnId['big-o'].title, en: learnEn['big-o'].title },
    description: { id: learnId['big-o'].description, en: learnEn['big-o'].description },
    lessons: learnId['big-o'].lessons.map((lesson, idx) => ({
      id: lesson.id,
      title: { id: lesson.title, en: learnEn['big-o'].lessons[idx]?.title },
      content: { id: lesson.content, en: learnEn['big-o'].lessons[idx]?.content }
    }))
  },
  {
    id: 'flutter-mastery',
    track: 'flutter',
    date: '2026-08-01',
    tags: ['Flutter', 'Mobile', 'UI'],
    title: { id: learnId['flutter-mastery'].title, en: learnEn['flutter-mastery'].title },
    description: { id: learnId['flutter-mastery'].description, en: learnEn['flutter-mastery'].description },
    lessons: learnId['flutter-mastery'].lessons.map((lesson, idx) => ({
      id: lesson.id,
      title: { id: lesson.title, en: learnEn['flutter-mastery'].lessons[idx]?.title },
      content: { id: lesson.content, en: learnEn['flutter-mastery'].lessons[idx]?.content }
    }))
  },
  {
    id: 'dart-mastery',
    track: 'dart',
    date: '2026-07-15',
    tags: ['Dart', 'Programming', 'Mobile'],
    title: { id: learnId['dart-mastery'].title, en: learnEn['dart-mastery'].title },
    description: { id: learnId['dart-mastery'].description, en: learnEn['dart-mastery'].description },
    lessons: learnId['dart-mastery'].lessons.map((lesson, idx) => ({
      id: lesson.id,
      title: { id: lesson.title, en: learnEn['dart-mastery'].lessons[idx]?.title },
      content: { id: lesson.content, en: learnEn['dart-mastery'].lessons[idx]?.content }
    }))
  },
  {
    id: 'golang-mastery',
    track: 'golang',
    date: '2026-07-10',
    tags: ['Golang', 'Backend'],
    title: { id: learnId['golang-mastery'].title, en: learnEn['golang-mastery'].title },
    description: { id: learnId['golang-mastery'].description, en: learnEn['golang-mastery'].description },
    lessons: learnId['golang-mastery'].lessons.map((lesson, idx) => ({
      id: lesson.id,
      title: { id: lesson.title, en: learnEn['golang-mastery'].lessons[idx]?.title },
      content: { id: lesson.content, en: learnEn['golang-mastery'].lessons[idx]?.content }
    }))
  },
  {
    id: 'react-mastery',
    track: 'react',
    date: '2026-07-01',
    tags: ['React', 'Frontend'],
    title: { id: learnId['react-mastery'].title, en: learnEn['react-mastery'].title },
    description: { id: learnId['react-mastery'].description, en: learnEn['react-mastery'].description },
    lessons: learnId['react-mastery'].lessons.map((lesson, idx) => ({
      id: lesson.id,
      title: { id: lesson.title, en: learnEn['react-mastery'].lessons[idx]?.title },
      content: { id: lesson.content, en: learnEn['react-mastery'].lessons[idx]?.content }
    }))
  },
];

export const SKILLS = [
  { name: 'Frontend', items: ['React', 'Next.js', 'Vue', 'Nuxt.js', 'Sveltekit', 'Tailwind CSS', 'TypeScript', 'Shopify'] },
  { name: 'Backend', items: ['Node.js', 'Express', 'Elysia'] },
  { name: 'Tools', items: ['Git', 'Docker', 'Antigravity', 'VS Code'] },
  { name: 'Database', items: ['PostgreSQL', 'Supabase', 'SQLite'] },
];

export const PROJECTS = [
  {
    title: 'HPKE Wrapper',
    description: 'Pengembangan dari library sveltekit hpke wrapper menjadi library agnostic yang bisa digunakan pada meta framework seperti sveltekit, nextjs, nuxtjs, dan lainnya.',
    tech: ['TypeScript', 'hpke-js', 'Nodejs'],
    link: 'https://www.npmjs.com/package/@ubay182/hpke-wrapper',
    image: '/hpke.jpeg',
    category: 'library',
  },
  {
    title: 'Sveltekit HPKE Wrapper',
    description: 'Library wrapper untuk encryption data yang dibuat menggunakan Typescript dan hpke-js.',
    tech: ['TypeScript', 'hpke-js', 'Sveltekit'],
    link: 'https://www.npmjs.com/package/@ubay182/sveltekit-hpke-wrapper',
    image: '/hpke.jpeg',
    category: 'library',
  },
  {
    title: 'Mini Super Fetch',
    description: 'Library kecil untuk fetch data yang memiliki fitur seperti axios dan tanstack query.',
    tech: ['TypeScript'],
    link: 'https://www.npmjs.com/package/@ubay182/mini-super-fetch',
    image: '/mini-super-fetch.jpeg',
    category: 'library',
  },
  {
    title: 'Meme Generator',
    description: 'Aplikasi meme generator untuk senang senang dan share ke sosial media.',
    tech: ['React Native', 'React Native Gesture', 'SKIA', 'React Native Reanimated', 'Zustand', 'TypeScript'],
    link: '#',
    image: '/meme.jpeg',
    category: 'mobile',
  },
  {
    title: 'Shopify - Autopro Performance',
    description: 'UI Theme shopify khusus untuk automotive',
    tech: ['Liquid', 'Tailwind'],
    link: 'https://ubay-dev-studio.myshopify.com?preview_theme_id=153221562525',
    image: '/shopify-auto.jpeg',
    category: 'frontend',
  },
  {
    title: 'Shopify - Sun Store',
    description: 'UI Theme shopify khusus untuk ecommerce',
    tech: ['Liquid', 'Tailwind'],
    link: 'https://ubay-dev-studio.myshopify.com/?preview_theme_id=153275924637',
    image: '/shopify-sunstore.jpeg',
    category: 'frontend',
  },
  {
    title: 'Montrack',
    description: 'Aplikasi monitoring pengiriman barang antar negara atau antar kota yang memudahkan pengguna dalam melacak status kiriman secara real-time.',
    tech: ['Nuxt.js', 'Echarts', 'React Native', 'Typescript', 'Tailwind'],
    link: 'https://anexindo.id',
    image: '/montrack-2.jpeg',
    category: 'frontend',
  },
  {
    title: 'Polri Connect',
    description: 'Aplikasi konferensi video yang dikembangkan untuk kebutuhan internal kepolisian, mirip dengan Google Meet atau Zoom. Aplikasi ini memungkinkan rapat virtual dan komunikasi jarak jauh, serta dilengkapi dengan fitur-fitur seperti berbagi layar dan dukungan multi-pengguna.',
    tech: ['Next.js', 'Typescript', 'Radix UI', 'Zustand', 'TrueConf SDK'],
    link: 'https://mobilevicon.polri.go.id/',
    image: '/polri-connect.jpeg',
    category: 'frontend',
  },
  {
    title: 'Sehat Indonesiaku',
    description: 'Platform kesehatan digital yang dikembangkan untuk memantau status kesehatan masyarakat di Indonesia. Diantaranya seperti pencatatan imunisasi rutin, pengelolaan data kesehatan, dan pelacakan riwayat medis.',
    tech: ['Nuxt.js', 'Typescript', 'Pinia', 'Uno CSS'],
    link: 'https://sehatindonesiaku.kemkes.go.id',
    image: '/asik-2.jpeg',
    category: 'frontend',
  },
  {
    title: 'Dashboard Sehat Indonesiaku',
    description: 'Platform untuk memantau dan menganalisis data kesehatan secara komprehensif.',
    tech: ['Echarts', 'Nuxt.js', 'Typescript', 'Pinia', 'Uno CSS'],
    link: 'https://sehatindonesiaku.kemkes.go.id',
    image: '/asik-dashboard.jpeg',
    category: 'frontend',
  },
  {
    title: 'Cek Kesehatan Gratis (CKG)',
    description: 'Program pemerintah yang bertujuan memberikan pemeriksaan kesehatan tanpa biaya kepada masyarakat Indonesia. agar masyarakat bisa melakukan deteksi dini berbagai penyakit serta memantau kondisi kesehatannya secara berkala.',
    tech: ['Nuxt.js', 'Typescript', 'Pinia', 'Uno CSS', 'JSPdf'],
    link: 'https://bblabkesling.go.id/r-tiga-cara-daftar-ckg',
    image: '/asik-ckg.jpeg',
    category: 'frontend',
  },
  {
    title: 'Kelola Uang',
    description: 'Aplikasi pengelola keuangan pribadi yang simpel dan mudah digunakan.',
    tech: ['Ionic', 'Typescript', 'Capacitor', 'Tailwind', 'SQLite'],
    link: 'https://kelola-uang.netlify.app/',
    image: '/kelola-uang.jpeg',
    category: 'mobile',
  },
  {
    title: 'Homi',
    description: 'Aplikasi smarthome yang memungkinkan pengguna mengontrol dan mengelola perangkat rumah pintar dari satu platform.',
    tech: ['React Native', 'Typescript', 'MQTT'],
    link: '#',
    image: '/homi.jpeg',
    category: 'mobile',
  },
  {
    title: 'TTDK Design System - React',
    description: 'Library komponen UI Design System resmi untuk React yang dibangun dengan TypeScript agar konsisten dan mudah digunakan ulang.',
    tech: ['React', 'TypeScript', 'Design System'],
    link: 'https://www.npmjs.com/package/@ttdk-design-system/library-react',
    image: '/ttdk-react.jpeg',
    category: 'library',
  },
  {
    title: 'TTDK Design System - Vue',
    description: 'Library komponen UI Design System resmi untuk Vue yang dibangun dengan TypeScript agar konsisten dan mudah digunakan ulang.',
    tech: ['Vue', 'TypeScript', 'Design System'],
    link: 'https://www.npmjs.com/package/@ttdk-design-system/library-vue',
    image: '/ttdk-vue.jpeg',
    category: 'library',
  },
  {
    title: 'TTDK Design System - Svelte',
    description: 'Library komponen UI Design System resmi untuk Svelte yang dibangun dengan TypeScript agar konsisten dan mudah digunakan ulang.',
    tech: ['Svelte', 'TypeScript', 'Design System'],
    link: 'https://www.npmjs.com/package/@ttdk-design-system/library-svelte',
    image: '/ttdk-svelte.jpeg',
    category: 'library',
  },
];
