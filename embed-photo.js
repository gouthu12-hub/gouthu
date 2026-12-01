/**
 * embed-photo.js
 * ──────────────────────────────────────────────────────────────
 * Run this script ONCE to bake Gouthami's photograph directly
 * into the resume HTML as a base64 data URI.
 *
 * Usage:
 *   node embed-photo.js <path-to-photo>
 *
 * Example:
 *   node embed-photo.js "C:/Users/CHETAN/OneDrive/Desktop/WhatsApp Image 2026-12-01 at 12.50.46 PM.jpeg"
 *
 * Output:
 *   public/resume-final.html  — self-contained, opens in any browser
 * ──────────────────────────────────────────────────────────────
 */

const fs   = require('fs')
const path = require('path')

const photoPath = process.argv[2]

if (!photoPath) {
  console.error('\n❌  Usage: node embed-photo.js "<path-to-photo>"\n')
  process.exit(1)
}

if (!fs.existsSync(photoPath)) {
  console.error(`\n❌  File not found: ${photoPath}\n`)
  process.exit(1)
}

const ext     = path.extname(photoPath).toLowerCase()
const mimeMap = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }
const mime    = mimeMap[ext] || 'image/jpeg'

const b64     = fs.readFileSync(photoPath).toString('base64')
const dataUri = `data:${mime};base64,${b64}`

const htmlPath = path.join(__dirname, 'public', 'resume.html')
let html       = fs.readFileSync(htmlPath, 'utf8')

// Replace the placeholder src with the real base64 photo
html = html.replace(
  /src="data:image\/svg\+xml[^"]*"\s*\n?\s*alt="Gouthami Bhandari"/,
  `src="${dataUri}"\n        alt="Gouthami Bhandari"`
)

const outPath = path.join(__dirname, 'public', 'resume-final.html')
fs.writeFileSync(outPath, html, 'utf8')

console.log('\n✅  Done!')
console.log(`   Photo embedded (${Math.round(b64.length / 1024)} KB base64)`)
console.log(`   Output: ${outPath}`)
console.log('\n   Open in browser:  public/resume-final.html')
console.log('   Print to PDF:     Ctrl+P → Save as PDF\n')
