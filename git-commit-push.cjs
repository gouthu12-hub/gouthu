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

// Pull remote changes first (repo already has content)
console.log('\n--- Pulling remote changes ---')
run('git pull https://gouthu12-hub@github.com/gouthu12-hub/gouthu.git main --allow-unrelated-histories --no-edit --strategy-option=ours')

// Stage all updated files
console.log('\n--- Staging files ---')
run('git add -A')

// Check if there's anything to commit
const status = execSync('git status --porcelain', { cwd: __dirname, encoding: 'utf8' }).trim()
if (status) {
  console.log('\n--- Committing ---')
  run('git commit -m "Fix CSS build errors and add complete portfolio"')
} else {
  console.log('\nNothing new to commit — already up to date.')
}

// Push
console.log('\n--- Pushing to GitHub ---')
const ok = run('git push -u origin main')

if (ok) {
  console.log('\n✅ Successfully pushed to https://github.com/gouthu12-hub/gouthu')
} else {
  console.log('\n--- MANUAL STEPS REQUIRED ---')
  console.log('Run these commands in your terminal:')
  console.log('\n  cd "C:\\Users\\CHETAN\\OneDrive\\Desktop\\portfolio"')
  console.log('  git pull origin main --allow-unrelated-histories --no-edit')
  console.log('  git push -u origin main')
  console.log('\nEnter your GitHub Personal Access Token when prompted.')
}
