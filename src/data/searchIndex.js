/**
 * Search index — every entry maps to a portfolio section.
 * id        : section element id to scroll to
 * category  : shown as the group label in results
 * title     : main result title
 * keywords  : all terms that should match this result (lowercase)
 */
export const searchIndex = [
  // ── Resume ────────────────────────────────────────────────────
  {
    id: 'resume',
    category: 'RESUME',
    title: 'My Resume',
    desc: 'View & download Gouthami\'s actual resume PDF',
    icon: '📄',
    keywords: ['resume', 'cv', 'curriculum vitae', 'download resume', 'view resume', 'pdf', 'download cv', 'my resume', 'explore resume', 'gouthami resume', 'bhandari resume'],
  },
  {
    id: 'resume',
    category: 'RESUME',
    title: 'Download Resume',
    desc: 'Download Gouthami_Bhandari_Resume.pdf',
    icon: '⬇️',
    keywords: ['download', 'download resume', 'download pdf', 'save resume', 'get resume'],
  },
  {
    id: 'resume',
    category: 'RESUME',
    title: 'View Resume',
    desc: 'Open the resume PDF in your browser',
    icon: '👁️',
    keywords: ['view resume', 'open resume', 'view pdf', 'read resume', 'see resume'],
  },

  // ── Home ──────────────────────────────────────────────────────
  {
    id: 'home',
    category: 'HOME',
    title: 'Gouthami Bhandari',
    desc: 'CS&E Student — PESITM, Shivamogga',
    icon: '👩‍💻',
    keywords: ['gouthami', 'bhandari', 'home', 'hero', 'portfolio', 'student'],
  },

  // ── About ─────────────────────────────────────────────────────
  {
    id: 'about',
    category: 'ABOUT',
    title: 'About Gouthami',
    desc: 'Who I am, my background and learning mindset',
    icon: '✨',
    keywords: ['about', 'gouthami', 'bhandari', 'pesitm', 'shivamogga', 'karnataka', 'background', 'introduction', 'bio', 'who'],
  },

  // ── Skills ────────────────────────────────────────────────────
  {
    id: 'skills',
    category: 'SKILLS',
    title: 'Technical Skills',
    desc: 'Python, C Programming, Java and more',
    icon: '⚡',
    keywords: ['skills', 'technical', 'programming', 'languages', 'python', 'c', 'java', 'ai', 'artificial intelligence', 'software', 'development', 'problem solving', 'coding'],
  },
  {
    id: 'skills',
    category: 'SKILLS',
    title: 'Python',
    desc: 'Primary language for scripting and AI exploration',
    icon: '🐍',
    keywords: ['python', 'scripting', 'programming', 'skill'],
  },
  {
    id: 'skills',
    category: 'SKILLS',
    title: 'C Programming',
    desc: 'Systems-level programming and embedded work',
    icon: '⚙️',
    keywords: ['c', 'c programming', 'systems', 'embedded', 'low level', 'skill'],
  },
  {
    id: 'skills',
    category: 'SKILLS',
    title: 'Java',
    desc: 'Object-oriented programming and design patterns',
    icon: '☕',
    keywords: ['java', 'oop', 'object oriented', 'skill'],
  },
  {
    id: 'skills',
    category: 'SKILLS',
    title: 'Artificial Intelligence',
    desc: 'AI fundamentals, certified course completed',
    icon: '🤖',
    keywords: ['artificial intelligence', 'ai', 'machine learning', 'ml', 'neural', 'certified', 'skill'],
  },

  // ── Projects ──────────────────────────────────────────────────
  {
    id: 'projects',
    category: 'PROJECTS',
    title: 'Smart Railway Gate',
    desc: 'Automated railway crossing prototype using sensors',
    icon: '🚉',
    keywords: ['smart railway gate', 'railway', 'gate', 'automation', 'sensor', 'embedded', 'microcontroller', 'project', 'prototype'],
  },
  {
    id: 'projects',
    category: 'PROJECTS',
    title: 'Temperature-Based Fan Speed Controller',
    desc: 'Automatic fan speed control using temperature sensor',
    icon: '🌡️',
    keywords: ['temperature', 'fan', 'speed', 'controller', 'pwm', 'sensor', 'embedded', 'project', 'control system'],
  },

  // ── Hackathons ────────────────────────────────────────────────
  {
    id: 'hackathons',
    category: 'EXPERIENCE',
    title: 'Hackathon Participation',
    desc: 'Participated in 3 hackathons — teamwork and innovation',
    icon: '🏆',
    keywords: ['hackathon', 'hackathons', 'competition', 'team', 'teamwork', 'innovation', 'problem solving', 'collaborative', 'experience', 'competitive'],
  },

  // ── Certifications ────────────────────────────────────────────
  {
    id: 'certifications',
    category: 'CERTIFICATIONS',
    title: 'Introduction to Artificial Intelligence',
    desc: 'Completed AI certification course',
    icon: '🎖️',
    keywords: ['certification', 'certifications', 'certificate', 'ai', 'artificial intelligence', 'course', 'completed', 'intro to ai'],
  },

  // ── Education ─────────────────────────────────────────────────
  {
    id: 'education',
    category: 'EDUCATION',
    title: 'PESITM — B.E. Computer Science',
    desc: 'CGPA 8.4 · 3rd Semester · Shivamogga',
    icon: '🎓',
    keywords: ['education', 'pesitm', 'pes', 'institute', 'technology', 'management', 'bachelor', 'engineering', 'computer science', 'be', 'b.e', 'cgpa', '8.4', 'semester', 'degree', 'college', 'university', 'shivamogga'],
  },

  // ── Contact ───────────────────────────────────────────────────
  {
    id: 'contact',
    category: 'CONTACT',
    title: 'Email & Contact',
    desc: 'gouthami6030@gmail.com',
    icon: '✉️',
    keywords: ['contact', 'email', 'mail', 'gmail', 'reach', 'connect', 'message', 'gouthami6030'],
  },
  {
    id: 'contact',
    category: 'CONTACT',
    title: 'GitHub Profile',
    desc: 'github.com/gouthu12-hub',
    icon: '💻',
    keywords: ['github', 'git', 'code', 'repository', 'profile', 'gouthu12', 'hub', 'social'],
  },
  {
    id: 'contact',
    category: 'CONTACT',
    title: 'Location',
    desc: 'Shivamogga, Karnataka, India',
    icon: '📍',
    keywords: ['location', 'shivamogga', 'karnataka', 'india', 'where'],
  },
]

/**
 * Returns results for a given query string.
 * Deduplicates by (id + title) so the same entry never appears twice.
 */
export function searchPortfolio(query) {
  if (!query || query.trim().length < 1) return []
  const q = query.toLowerCase().trim()

  const results = searchIndex.filter((item) =>
    item.keywords.some((kw) => kw.includes(q)) ||
    item.title.toLowerCase().includes(q) ||
    item.desc.toLowerCase().includes(q) ||
    item.category.toLowerCase().includes(q)
  )

  // Deduplicate by id+title
  const seen = new Set()
  return results.filter((r) => {
    const key = r.id + '|' + r.title
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}
