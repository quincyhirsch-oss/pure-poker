// One-time vault → course content migration.
// Usage: node scripts/migrate-vault.mjs <moduleId> <vaultSubdir> [noteName ...]
//   e.g. node scripts/migrate-vault.mjs srp-flop-ip "poker/SRP/SRP IP PFA/flop"
// Copies each note's body (frontmatter stripped, callouts normalized,
// ![[embeds]] rewritten + images copied to public/assets/course/<moduleId>/).
import fs from 'node:fs'
import path from 'node:path'

const VAULT = 'C:/Users/quinc/OneDrive/Desktop/AI/Poker Brain'
const SITE = path.resolve(import.meta.dirname, '..')
const IMAGE_DIRS = [
  path.join(VAULT, 'image folder/flop-textures'),
  path.join(VAULT, 'image folder/flop-study'),
  path.join(VAULT, 'image folder/pasted screenies'),
  path.join(VAULT, 'image folder'),
]

const [moduleId, vaultSubdir, ...only] = process.argv.slice(2)
if (!moduleId || !vaultSubdir) {
  console.error('usage: node migrate-vault.mjs <moduleId> <vaultSubdir> [noteName...]')
  process.exit(1)
}

const kebab = s => s.toLowerCase().replace(/['']/g, '').replace(/[^a-z0-9.]+/g, '-').replace(/^-+|-+$/g, '')
const titleCase = s => s.replace(/[-_]/g, ' ').replace(/\.png$/i, '').replace(/\b\w/g, c => c.toUpperCase())

function findImage(name) {
  for (const dir of IMAGE_DIRS) {
    const p = path.join(dir, name)
    if (fs.existsSync(p)) return p
  }
  return null
}

function migrate(srcPath, destPath) {
  let text = fs.readFileSync(srcPath, 'utf8')

  // strip frontmatter
  text = text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')

  // normalize callouts: "> [!type]+ Title" → "> [!type] Title" + ensure blank "> " line after
  const lines = text.split(/\r?\n/)
  const out = []
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^>\s*\[!(\w+)\][+-]?\s*(.*)$/)
    if (m) {
      out.push(`> [!${m[1].toLowerCase()}] ${m[2]}`.trimEnd())
      const next = lines[i + 1] ?? ''
      if (/^>\s*\S/.test(next)) out.push('>')
    } else {
      out.push(lines[i])
    }
  }
  text = out.join('\n')

  // rewrite embeds + copy images
  const assetDir = path.join(SITE, 'public/assets/course', moduleId)
  text = text.replace(/!\[\[([^\]|]+?)(?:\|[^\]]*)?\]\]/g, (full, name) => {
    name = name.trim()
    const src = findImage(name)
    if (!src) {
      console.warn(`  MISSING IMAGE: ${name}`)
      return ''
    }
    fs.mkdirSync(assetDir, { recursive: true })
    const destName = kebab(name)
    fs.copyFileSync(src, path.join(assetDir, destName))
    return `![${titleCase(name)}](/assets/course/${moduleId}/${destName})`
  })

  // convert remaining wiki-links to plain text
  text = text.replace(/\[\[([^\]|]+?)(?:\|([^\]]*))?\]\]/g, (_, target, label) => label || target)

  fs.mkdirSync(path.dirname(destPath), { recursive: true })
  fs.writeFileSync(destPath, text.trim() + '\n')
}

const srcDir = path.join(VAULT, vaultSubdir)
const notes = fs.readdirSync(srcDir).filter(f => f.endsWith('.md'))
const selected = only.length ? notes.filter(f => only.includes(f) || only.includes(f.replace('.md', ''))) : notes

for (const note of selected) {
  const lessonId = kebab(note.replace('.md', ''))
  const dest = path.join(SITE, 'src/content', moduleId, `${lessonId}.md`)
  console.log(`${note} → ${moduleId}/${lessonId}.md`)
  migrate(path.join(srcDir, note), dest)
}
console.log(`done: ${selected.length} notes`)
