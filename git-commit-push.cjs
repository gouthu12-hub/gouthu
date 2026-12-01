const { execSync } = require('child_process')
const run = (cmd, opts={}) => {
  console.log('>', cmd)
  try {
    const out = execSync(cmd, { cwd: __dirname, encoding: 'utf8', stdio: ['pipe','pipe','pipe'], ...opts })
    if (out && out.trim()) console.log(out.trim())
    return true
  } catch (e) {
    const msg = (e.stdout || '') + (e.stderr || '') + e.message
    if (msg.trim()) console.log(msg.trim())
    return false
  }
}

// Stage latest files (CSS fix etc)
console.log('\n--- Staging all files ---')
run('git add -A')

const status = execSync('git status --porcelain', { cwd: __dirname, encoding: 'utf8' }).trim()
if (status) {
  console.log('\n--- Committing CSS fix and final portfolio ---')
  run('git commit -m "Fix CSS build errors - complete portfolio"')
} else {
  console.log('\nAll already committed.')
}

// Force push — overwrites remote (remote only had a README)
console.log('\n--- Force pushing to GitHub ---')
const ok = run('git push -u origin main --force')

if (ok) {
  console.log('\n SUCCESS: Pushed to https://github.com/gouthu12-hub/gouthu')
} else {
  console.log('\n Authentication needed. Run manually in your terminal:\n')
  console.log('  cd "C:\\Users\\CHETAN\\OneDrive\\Desktop\\portfolio"')
  console.log('  git push -u origin main --force')
  console.log('\n  Username: gouthu12-hub')
  console.log('  Password: your GitHub Personal Access Token (ghp_...)')
}
