import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { groups, inGroup, bio, site, countWord, metaLine, contact, priceLabel } from './src/data.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// The gallery is rendered by React, but crawlers and no-JS visitors should
// still get every work and its note. This writes them into #root at build
// time; React replaces it on mount.
function staticWorks() {
  const work = (p) =>
    `<article><h3>${esc(p.title)}</h3><p>${esc(p.note)}</p>` +
    `<p><a href="${p.src}">${esc(p.title)}</a> — ${esc(metaLine(p))} — ${esc(priceLabel(p))}</p></article>`
  return `<main class="static-story"><h1>Nhu — ${esc(site.title.join(' '))}</h1>` +
    `<p>${esc(site.lede)} ${countWord[0].toUpperCase() + countWord.slice(1)} works.</p>` +
    groups.map((g) => `<section><h2>${esc(g.label)}</h2>${g.line ? `<p>${esc(g.line)}</p>` : ''}${inGroup(g.id).map(work).join('')}</section>`).join('') +
    `<section><h2>About the artist</h2>${bio.map((b) => `<p>${esc(b)}</p>`).join('')}</section>` +
    `<p>For availability, pricing or commissions, write to Nhu at ${contact.email} or through the inquiry form on this page. Nhu lives and works in ${esc(contact.city)}.</p></main>`
}

export default defineConfig({
  plugins: [
    react(),
    { name: 'static-works', transformIndexHtml: (html) => html.replace('<!--static-story-->', staticWorks()) }
  ]
})
