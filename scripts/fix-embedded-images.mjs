// Extract base64 data-URI images from migrated lesson .md files into real PNGs,
// and strip broken Notion-style attachment: links.
import fs from 'node:fs'
import path from 'node:path'

const SITE = path.resolve(import.meta.dirname, '..')
const CONTENT = path.join(SITE, 'src/content')

for (const moduleId of fs.readdirSync(CONTENT)) {
  const dir = path.join(CONTENT, moduleId)
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.md')) continue
    const p = path.join(dir, file)
    let text = fs.readFileSync(p, 'utf8')
    let n = 0

    // extract data-URI images
    text = text.replace(/!\[([^\]]*)\]\(data:image\/(\w+);base64,([A-Za-z0-9+/=\s]+?)\)/g, (_, alt, ext, b64) => {
      n++
      const assetDir = path.join(SITE, 'public/assets/course', moduleId)
      fs.mkdirSync(assetDir, { recursive: true })
      const name = `${file.replace('.md', '')}-embedded-${n}.${ext === 'jpeg' ? 'jpg' : ext}`
      fs.writeFileSync(path.join(assetDir, name), Buffer.from(b64.replace(/\s/g, ''), 'base64'))
      return `![${alt || 'Solver Output'}](/assets/course/${moduleId}/${name})`
    })

    // strip broken attachment links (Notion import artifacts)
    const before = text
    text = text.replace(/!\[[^\]]*\]\(attachment:[^)]*\)\n?/g, '')
    if (n > 0 || text !== before) {
      fs.writeFileSync(p, text)
      console.log(`${moduleId}/${file}: ${n} embedded images extracted${text !== before && n === 0 ? ', attachments stripped' : ''}`)
    }
  }
}
console.log('done')
