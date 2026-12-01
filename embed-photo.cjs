/**
 * embed-photo.cjs
 * ──────────────────────────────────────────────────────────────
 * Run this ONCE to bake Gouthami's photograph into the resume HTML
 * as a self-contained base64 data URI.
 *
 * Usage:
 *   node embed-photo.cjs "<path-to-photo>"
 *
 * Example (copy the actual photo to your Desktop first):
 *   node embed-photo.cjs "C:/Users/CHETAN/OneDrive/Desktop/gouthami-photo.jpeg"
 *
 * Output:
 *   public/resume-final.html — open in any browser, then Ctrl+P → Save as PDF
 * ──────────────────────────────────────────────────────────────
 */

const fs   = require('fs')
const path = require('path')

const photoPath = process.argv[2]

if (!photoPath) {
  console.error('\n❌  Usage: node embed-photo.cjs "<path-to-photo>"\n')
  process.exit(1)
}

if (!fs.existsSync(photoPath)) {
  console.error(`\n❌  File not found: ${photoPath}`)
  console.error('    Make sure the path is correct and the file exists.\n')
  process.exit(1)
}

const ext     = path.extname(photoPath).toLowerCase()
const mimeMap = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }
const mime    = mimeMap[ext] || 'image/jpeg'

console.log(`\n📷  Reading photo: ${photoPath}`)
const b64     = fs.readFileSync(photoPath).toString('base64')
const dataUri = `data:${mime};base64,${b64}`
console.log(`    Size: ${Math.round(b64.length / 1024)} KB (base64)`)

const htmlPath = path.join(__dirname, 'public', 'resume.html')
let html       = fs.readFileSync(htmlPath, 'utf8')

// Replace the placeholder SVG src with the real base64 photo
const before = html.match(/src="data:image\/svg\+xml[^"]*"/)
if (before) {
  html = html.replace(
    /src="data:image\/svg\+xml[^"]*"/,
    `src="${dataUri}"`
  )
  console.log('    ✅  Placeholder replaced with real photo.')
} else {
  console.log('    ⚠️  Placeholder not found — may already have been replaced.')
}

const outPath = path.join(__dirname, 'public', 'resume-final.html')
fs.writeFileSync(outPath, html, 'utf8')

console.log('\n✅  Done!')
console.log(`   Output saved to: ${outPath}`)
console.log('\n   Steps to get your PDF:')
console.log('   1. Open public/resume-final.html in Chrome or Edge')
console.log('   2. Press Ctrl+P (or Cmd+P on Mac)')
console.log('   3. Set Destination → Save as PDF')
console.log('   4. Set Paper size → A4, Margins → None, Scale → 90–95%')
console.log('   5. Enable "Background graphics"')
console.log('   6. Click Save\n')
