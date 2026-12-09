// Case studies for the UI / UX projects. Each one opens at /ui-ux/<slug>.
//
// DRAFTS    → these pages only exist on your own computer (npm run dev). They are left out of the
//             published site entirely, so unfinished text can never go live by accident.
// PUBLISHED → these pages are live, and the project card on /ui-ux links to them.
// To publish a case study, move it from DRAFTS to PUBLISHED.
//
// Text inside [square brackets] is a note to fill in. It shows highlighted on the page.
// Replace the whole bracket, including the brackets, with the real text.

const PUBLISHED = [
  {
    slug: 'sohnne',
    name: 'Sohnne',
    kind: 'Furniture e-commerce website',
    href: 'https://sohnne.com/',
    cover: '/assets/imgs/site/uiux-sohnne.jpg',
    summary: 'UX, UI and 3D product views for an online furniture store.',
    facts: [
      { label: 'Role', value: 'Senior UI/UX & 3D Designer at PT. Equinox Technology Indonesia' },
      { label: 'Timeline', value: '[bulan/tahun mulai] to [selesai, atau "ongoing"]' },
      { label: 'Team', value: '[mis. 1 product manager, 2 developers, saya satu-satunya designer]' },
      { label: 'Tools', value: 'Figma, Blender [tambah yang lain kalau ada]' },
    ],
    sections: [
      {
        title: 'The problem',
        paragraphs: [
          'Sohnne sells furniture online, where shoppers can’t sit on a chair or see a table in their room before paying. [Satu atau dua kalimat tentang masalah nyata yang Anda temukan, mis. halaman produk hanya berisi foto statis dan tim CS terus ditanya soal ukuran dan bahan.]',
        ],
      },
      {
        title: 'What I did',
        paragraphs: [
          'I owned the UX and UI for [halaman mana: home, halaman produk, checkout, atau seluruh situs]. I started with [riset apa: review analytics, audit kompetitor, wawancara dengan tim CS], mapped the user flows, and built wireframes before moving to final UI in Figma.',
          '[Satu keputusan desain yang spesifik beserta alasannya, mis. memindahkan ukuran dan bahan ke bagian atas halaman produk karena itu yang paling sering ditanyakan pembeli.]',
          'I also modelled [jumlah] of the products in 3D and worked with the developers to put an interactive 3D view on the product page, so shoppers can look a piece over from every angle before they buy. [Hapus paragraf ini kalau 3D interaktif tidak dipakai di Sohnne.]',
        ],
      },
      {
        title: 'Handoff',
        paragraphs: [
          'I built a reusable component library in Figma so developers could build new pages without waiting for new designs. [Satu detail nyata, mis. jumlah komponen atau cara Anda mendokumentasikannya.]',
        ],
      },
      {
        title: 'Result',
        paragraphs: [
          '[Angka kalau ada: conversion rate, add-to-cart, bounce rate, atau jumlah pertanyaan ke CS. Kalau tidak ada angka, tulis apa yang berubah setelah situs diluncurkan.]',
        ],
      },
      {
        title: 'What I’d do differently',
        paragraphs: ['[Satu kalimat jujur. Bagian ini opsional; hapus kalau tidak dipakai.]'],
      },
    ],
  },
];

const DRAFTS = [];

const CASE_STUDIES = import.meta.env.DEV
  ? [...PUBLISHED, ...DRAFTS.map((study) => ({ ...study, draft: true }))]
  : PUBLISHED;

export function findCaseStudy(slug) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

// The case study for a project on the UI / UX page, matched by the project's name.
export function caseStudyFor(projectName) {
  return findCaseStudy(projectName.toLowerCase());
}
