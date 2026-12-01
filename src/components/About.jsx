import React from 'react'
import { GraduationCap, Lightbulb, Code2, Target, Heart, Users } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import ProfilePhoto from './ProfilePhoto'

const cards = [
  {
    icon: GraduationCap,
    title: 'Education',
    desc: 'B.E. CS&E at PESITM, Shivamogga. 3rd Semester · CGPA 8.4',
    color: 'from-rose-gold/20 to-rose-soft/10',
  },
  {
    icon: Code2,
    title: 'Technical Interests',
    desc: 'Python, C, Java — focused on AI, software development and embedded systems.',
    color: 'from-rose-gold/15 to-transparent',
  },
  {
    icon: Lightbulb,
    title: 'Project Experience',
    desc: 'Smart Railway Gate & Temperature-based Fan Speed Controller — real engineering prototypes.',
    color: 'from-rose-soft/20 to-transparent',
  },
  {
    icon: Target,
    title: 'Career Aspirations',
    desc: 'Eager to contribute to innovative software products and grow as a developer.',
    color: 'from-rose-gold/10 to-rose-soft/15',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    desc: 'Competed in 3 hackathons — experienced in rapid teamwork and idea execution.',
    color: 'from-rose-soft/15 to-transparent',
  },
  {
    icon: Heart,
    title: 'Continuous Learning',
    desc: 'Always exploring — from AI certifications to new programming paradigms.',
    color: 'from-rose-gold/12 to-rose-soft/10',
  },
]

export default function About() {
  const { dark } = useTheme()

  return (
    <section id="about" className={`py-24 relative overflow-hidden ${dark ? 'bg-dark-700' : 'bg-light-800'}`}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal">
            <span className="section-label mb-4 inline-flex">A Little About Me</span>
          </div>
          <h2 className="reveal section-title mb-3">Who I Am</h2>
          <div className="rose-divider" />
        </div>

        {/* Top row: photo + text */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">

          {/* Photo */}
          <div className="reveal flex justify-center">
            <ProfilePhoto size="about" />
          </div>

          {/* Text */}
          <div className="space-y-5">
            <div className="reveal">
              <p className="font-sig text-4xl text-rose-gold mb-1">Gouthami Bhandari</p>
              <p className="font-lab text-xs tracking-widest uppercase text-rose-gold/70">CS&E Student · PESITM, Shivamogga</p>
            </div>
            <div className="reveal space-y-4 dark:text-ink-secondary text-ink-mid leading-relaxed">
              <p>
                I'm a <span className="text-rose-gold font-semibold">Computer Science &amp; Engineering</span> student
                at PES Institute of Technology and Management (PESITM), Shivamogga, maintaining a CGPA of{' '}
                <span className="text-rose-gold font-semibold">8.4</span>.
              </p>
              <p>
                My journey in technology is driven by curiosity. From writing my first lines of Python
                to building embedded systems prototypes, I approach each challenge with the mindset of an
                engineer and the creativity of a designer.
              </p>
              <p>
                I believe the most meaningful technology solves real problems. Whether competing in hackathons,
                exploring artificial intelligence, or collaborating with teammates — I always bring
                innovation and passion to everything I do.
              </p>
            </div>
            <div className="reveal grid grid-cols-2 gap-3 pt-2">
              {[
                { l: 'Degree',   v: 'B.E. CS&E' },
                { l: 'College',  v: 'PESITM' },
                { l: 'Semester', v: '3rd Semester' },
                { l: 'CGPA',     v: '8.4' },
              ].map(f => (
                <div key={f.l} className={`rounded-xl px-4 py-3 border border-rose-subtle ${dark ? 'bg-dark-600' : 'bg-light-600'}`}>
                  <p className="font-lab text-xs tracking-wider uppercase text-rose-gold/70 mb-0.5">{f.l}</p>
                  <p className={`font-hed font-semibold text-sm ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>{f.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <div
              key={c.title}
              className={`reveal rounded-2xl p-6 border border-rose-gold/12 hover:border-rose-gold/35 transition-all duration-300 hover:-translate-y-1 hover:shadow-rose-sm group
                ${dark ? 'bg-dark-600' : 'bg-light-600'}`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} border border-rose-gold/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <c.icon size={18} className="text-rose-gold" />
              </div>
              <h4 className={`font-hed font-semibold text-sm mb-2 ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>{c.title}</h4>
              <p className="dark:text-ink-secondary text-ink-mid text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
