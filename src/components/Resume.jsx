import React from 'react'
import {
  FileText, Download, ExternalLink,
  GraduationCap, Code2, Cpu, Trophy, Award, User
} from 'lucide-react'
import { useScrollRevealAll } from '../hooks/useScrollReveal'

const PDF_PATH        = '/Gouthami_Bhandari_Resume.pdf'
const PDF_DOWNLOAD    = 'Gouthami_Bhandari_Resume.pdf'

const highlights = [
  { icon: User,          label: 'Name',        value: 'Gouthami Bhandari',  color: 'from-violet-500 to-purple-600' },
  { icon: GraduationCap, label: 'Institution',  value: 'PESITM, Shivamogga', color: 'from-indigo-500 to-blue-600' },
  { icon: Code2,         label: 'CGPA',         value: '8.4',                color: 'from-purple-500 to-pink-600' },
  { icon: Cpu,           label: 'Skills',       value: 'Python · C · Java',  color: 'from-cyan-500 to-indigo-600' },
  { icon: Trophy,        label: 'Hackathons',   value: '3 Participated',     color: 'from-amber-500 to-orange-600' },
  { icon: Award,         label: 'Certification',value: 'Intro to AI',        color: 'from-green-500 to-teal-600' },
]

export default function Resume() {
  useScrollRevealAll('.resume-reveal')

  return (
    <section id="resume" className="py-24 relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ── */}
        <div className="text-center mb-14">
          <div className="resume-reveal reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-4">
            <FileText size={13} />
            <span>My Resume</span>
          </div>
          <h2 className="resume-reveal reveal section-title gradient-text">Explore My Resume</h2>
          <p className="resume-reveal reveal section-subtitle mx-auto">
            Discover my academic journey, technical skills, projects and experiences.
          </p>
        </div>

        {/* ── Highlight snapshot cards ── */}
        <div className="resume-reveal reveal grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {highlights.map((h, i) => (
            <div
              key={h.label}
              className="glass-card p-4 text-center hover:border-violet-500/30 transition-all duration-300 hover:-translate-y-1 group"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${h.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <h.icon size={16} className="text-white" />
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{h.label}</p>
              <p className="text-white font-semibold text-xs leading-tight">{h.value}</p>
            </div>
          ))}
        </div>

        {/* ── Main resume card ── */}
        <div className="resume-reveal reveal">
          <div className="glass-card border border-violet-500/20 p-10 text-center">

            {/* Icon */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-purple-900/50">
              <FileText size={36} className="text-white" />
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-white mb-1">Gouthami Bhandari</h3>
            <p className="text-violet-300 text-sm font-medium mb-2">Computer Science &amp; Engineering Student</p>
            <p className="text-gray-500 text-sm mb-8">PESITM, Shivamogga &nbsp;·&nbsp; CGPA 8.4 &nbsp;·&nbsp; 3rd Semester</p>

            {/* Divider */}
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent mx-auto mb-8" />

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* View — opens in new tab */}
              <a
                href={PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2 px-8 py-3 text-sm"
              >
                <ExternalLink size={16} />
                View Resume
              </a>

              {/* Download */}
              <a
                href={PDF_PATH}
                download={PDF_DOWNLOAD}
                className="btn-outline flex items-center gap-2 px-8 py-3 text-sm"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>

            {/* File hint */}
            <p className="text-gray-700 text-xs mt-6 font-mono">Gouthami_Bhandari_Resume.pdf</p>
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div className="resume-reveal reveal mt-10 text-center">
          <p className="text-gray-500 text-sm mb-4">
            Want to collaborate, hire or discuss an opportunity?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-primary inline-flex items-center gap-2 text-sm"
          >
            Get In Touch
            <ExternalLink size={15} />
          </a>
        </div>

      </div>
    </section>
  )
}
