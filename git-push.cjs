const { execSync } = require('child_process')
const run = (cmd) => {
  console.log('>', cmd)
  try {
    const out = execSync(cmd, { cwd: __dirname, encoding: 'utf8', stdio: ['pipe','pipe','pipe'] })
    if (out.trim()) console.log(out.trim())
    return true
  } catch (e) {
    const msg = (e.stdout || '') + (e.stderr || '') + e.message
    console.log(msg.trim())
    return false
  }
}

run('git config core.autocrlf false')
run('git commit -m "Initial commit - Gouthami Bhandari Portfolio"')
run('git branch -M main')
run('git remote remove origin')
run('git remote add origin https://github.com/gouthu12-hub/gouthu.git')
console.log('\nRemote set. Now pushing...')
const ok = run('git push -u origin main')
if (!ok) {
  console.log('\n--- AUTHENTICATION REQUIRED ---')
  console.log('Git could not authenticate automatically.')
  console.log('Please run this command manually in your terminal:')
  console.log('\n  cd "C:\\Users\\CHETAN\\OneDrive\\Desktop\\portfolio"')
  console.log('  git push -u origin main\n')
  console.log('If prompted, enter your GitHub username and a Personal Access Token (PAT).')
  console.log('Create a PAT at: https://github.com/settings/tokens')
}
