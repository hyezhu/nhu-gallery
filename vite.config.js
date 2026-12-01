import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { paintings, acts, story, countWord, metaLine, ROMAN } from './src/data.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// The story is rendered by React, but crawlers and no-JS visitors should
// still get the whole text. This writes it into #root at build time; React
// replaces it on mount.
function staticStory() {
  const body = acts.map((a) => {
    const nights = paintings.filter((p) => p.act === a.id).map((p) =>
      `<article><h3>Chapter ${ROMAN[p.n - 1]} — ${esc(p.title)}</h3><p>${esc(p.verse)}</p>` +
      `<p><a href="${p.src}">${esc(p.title)}</a> — ${esc(metaLine(p))}</p></article>`
    ).join('')
    return `<section><h2>Act ${a.numeral} — ${esc(a.title.join(' '))}</h2><p>${esc(a.line)}</p>${nights}</section>`
  }).join('')
  return `<main class="static-story"><h1>${story.title.join(' ')}</h1>` +
    `<p>A story in ${countWord} paintings by Nhu — original works, acrylic on canvas. ${esc(story.lede)}</p>${body}` +
    `<p>For availability, pricing or commissions, write to Nhu through the inquiry form on this page.</p></main>`
}

export default defineConfig({
  plugins: [
    react(),
    { name: 'static-story', transformIndexHtml: (html) => html.replace('<!--static-story-->', staticStory()) }
  ]
})
