import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'
import sharp from 'sharp'
import MarkdownIt from 'markdown-it'
import anchor from 'markdown-it-anchor'
import GithubSlugger from 'github-slugger'

const root = fileURLToPath(new URL('..', import.meta.url))
const VIRTUAL_ID = 'virtual:content'

const slugger = new GithubSlugger()
const md = new MarkdownIt({ html: true, linkify: true })
md.use(anchor, {
  slugify: (s) => slugger.slug(s),
  tabIndex: false,
  permalink: anchor.permalink.ariaHidden({
    placement: 'before',
    space: false,
    symbol: '<span class="icon icon-link"></span>',
    renderHref: (slug) => '#' + encodeURIComponent(slug)
  })
})

const pad = (n) => String(n).padStart(2, '0')

function formatDate(value) {
  if (!(value instanceof Date)) return undefined
  return `${pad(value.getUTCDate())}.${pad(value.getUTCMonth() + 1)}.${value.getUTCFullYear()}`
}

function formatTime(value) {
  if (!(value instanceof Date)) return undefined
  return `${pad(value.getUTCHours())}:${pad(value.getUTCMinutes())}`
}

function listMarkdown(dir, recursive) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory() && recursive) out.push(...listMarkdown(full, true))
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full)
  }
  return out.sort()
}

function readEntry(file) {
  const { data, content } = matter(fs.readFileSync(file, 'utf8'))
  slugger.reset()
  return { data, html: md.render(content), file }
}

function publicImage(entry, value) {
  if (!value) return undefined
  const abs = path.resolve(path.dirname(entry.file), value)
  const rel = path.relative(root, abs).split(path.sep).join('/')
  return { url: `/${rel}`, rel, abs }
}

const imageFiles = new Map()
const thumbFiles = new Map()

function load() {
  imageFiles.clear()
  thumbFiles.clear()
  const images = (entry, value) => {
    const img = publicImage(entry, value)
    if (!img) return undefined
    imageFiles.set(img.rel, img.abs)
    return img.url
  }
  const thumb = (entry, value, size) => {
    const img = publicImage(entry, value)
    if (!img) return undefined
    const rel = `${img.rel.slice(0, -path.extname(img.rel).length)}-${size}x${size}.jpg`
    thumbFiles.set(rel, { abs: img.abs, size })
    return `/${rel}`
  }

  const blogPosts = listMarkdown(path.join(root, 'blog'), true).map((file) => {
    const e = readEntry(file)
    return {
      title: e.data.title,
      slug: e.data.slug,
      path: `/blog/${e.data.slug}/`,
      date: formatDate(e.data.date),
      time: formatTime(e.data.date),
      timestamp: e.data.date?.getTime(),
      description: e.data.description,
      content: e.html
    }
  })

  const sessionEntries = listMarkdown(path.join(root, 'content/session'), true).map(readEntry)
  const speakerEntries = listMarkdown(path.join(root, 'content/speakers'), false).map(readEntry)
  const sponsorEntries = listMarkdown(path.join(root, 'content/sponsor'), true).map(readEntry)

  const speakersBySlug = new Map()
  const speakers = speakerEntries.map((e) => {
    const speaker = {
      sex: e.data.sex,
      name: e.data.name,
      slug: e.data.slug,
      path: `/speaker/${e.data.slug}/`,
      image: images(e, e.data.image),
      imageThumb: thumb(e, e.data.image, 180),
      imageThumb2x: thumb(e, e.data.image, 360),
      description: e.data.description,
      content: e.html,
      sessionSlugs: e.data.sessions || []
    }
    speakersBySlug.set(speaker.slug, speaker)
    return speaker
  })

  const sessions = sessionEntries.map((e) => ({
    title: e.data.title,
    slug: e.data.slug,
    path: `/session/${e.data.slug}/`,
    content: e.html,
    description: e.data.description,
    youtube: e.data.youtube,
    date: formatDate(e.data.date),
    time: formatTime(e.data.date),
    timestamp: e.data.date?.getTime(),
    speakerSlugs: e.data.speakers || []
  }))
  const sessionsBySlug = new Map(sessions.map((s) => [s.slug, s]))

  const speakerRef = (slug) => {
    const s = speakersBySlug.get(slug)
    return s && { sex: s.sex, slug: s.slug, path: s.path, name: s.name }
  }
  const sessionRef = (slug) => {
    const s = sessionsBySlug.get(slug)
    return s && { slug: s.slug, title: s.title, path: s.path }
  }

  const fileOrder = (list) => (a, b) => list.indexOf(a.slug) - list.indexOf(b.slug)
  const speakerOrder = speakerEntries.map((e) => e.data.slug)
  const sessionOrder = sessionEntries.map((e) => e.data.slug)

  const sessionsOut = sessions.map(({ speakerSlugs, ...s }) => {
    const refs = speakerSlugs.map(speakerRef).filter(Boolean)
    return { ...s, speakers: refs, speakersByFile: [...refs].sort(fileOrder(speakerOrder)) }
  })
  const speakersOut = speakers.map(({ sessionSlugs, ...s }) => {
    const refs = sessionSlugs.map(sessionRef).filter(Boolean)
    return { ...s, sessions: refs, sessionsByFile: [...refs].sort(fileOrder(sessionOrder)) }
  })

  const sponsors = sponsorEntries.map((e) => ({
    name: e.data.name,
    slug: e.data.slug,
    url: e.data.url,
    image: images(e, e.data.image),
    content: e.html
  }))

  return {
    blogPosts,
    sessions: sessionsOut,
    speakers: speakersOut,
    sponsors
  }
}

export default function contentPlugin() {
  return {
    name: 'devdays-content',
    resolveId(id) {
      if (id === VIRTUAL_ID) return '\0' + VIRTUAL_ID
    },
    load(id) {
      if (id !== '\0' + VIRTUAL_ID) return
      const data = load()
      return [
        `export const blogPosts = ${JSON.stringify(data.blogPosts)};`,
        `export const sessions = ${JSON.stringify(data.sessions)};`,
        `export const speakers = ${JSON.stringify(data.speakers)};`,
        `export const sponsors = ${JSON.stringify(data.sponsors)};`
      ].join('\n')
    },
    async generateBundle() {
      for (const [rel, abs] of imageFiles) {
        this.emitFile({ type: 'asset', fileName: rel, source: fs.readFileSync(abs) })
      }
      for (const [rel, { abs, size }] of thumbFiles) {
        const source = await sharp(abs)
          .rotate()
          .resize(size, size, { fit: 'cover', position: 'centre' })
          .flatten({ background: '#ffffff' })
          .jpeg({ quality: 75 })
          .toBuffer()
        this.emitFile({ type: 'asset', fileName: rel, source })
      }
    }
  }
}
