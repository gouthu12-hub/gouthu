const { execSync } = require('child_process')

function run(cmd) {
  console.log('>', cmd)
  try {
    const out = execSync(cmd, { cwd: __dirname, encoding: 'utf8', stdio: ['pipe','pipe','pipe'] })
    if (out && out.trim()) console.log(out.trim())
    return true
  } catch (e) {
    const msg = (e.stdout || '') + (e.stderr || '')
    if (msg.trim()) console.log(msg.trim())
    return false
  }
}

run('git add -A')

const status = execSync('git status --porcelain', { cwd: __dirname, encoding: 'utf8' }).trim()
if (status) {
  run('git commit -m "Fix blank page - complete working portfolio"')
} else {
  console.log('Nothing new to commit.')
}

run('git push origin main --force')
