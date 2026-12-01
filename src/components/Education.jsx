import React from 'react'
import { GraduationCap, MapPin, Calendar, Star, BookOpen } from 'lucide-react'
import { useScrollRevealAll } from '../hooks/useScrollReveal'

export default function Education() {
  useScrollRevealAll('.edu-reveal')

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="edu-reveal reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-4">
            <BookOpen size={13} />
            <span>Academic Background</span>
          </div>
          <h2 className="edu-reveal reveal section-title gradient-text">Education</h2>
          <p className="edu-reveal reveal section-subtitle mx-auto">
            Building a strong academic foundation in Computer Science and Engineering.
          </p>
        </div>

        {/* Education card */}
        <div className="edu-reveal reveal max-w-3xl mx-auto">
          <div className="glass-card border border-violet-500/20 hover:border-violet-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20 overflow-hidden group">
            {/* Top accent bar */}
            <div className="h-1 bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-600" />

            <div className="p-8">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                {/* Institution icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600/30 to-purple-600/20 border border-violet-500/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <GraduationCap size={28} className="text-violet-400" />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="text-white font-black text-xl mb-1">
                        PES Institute of Technology and Management
                      </h3>
                      <p className="text-violet-300 font-semibold">
                        Bachelor of Engineering — Computer Science & Engineering
                      </p>
                    </div>
                    {/* CGPA badge */}
                    <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-violet-500/20 to-purple-500/10 border border-violet-500/30 rounded-xl">
                      <Star size={14} className="text-yellow-400 fill-yellow-400" />
                      <div>
                        <div className="text-white font-black text-xl leading-none">8.4</div>
                        <div className="text-gray-500 text-xs">CGPA</div>
                      </div>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                      <MapPin size={14} className="text-violet-400" />
                      <span>Shivamogga, Karnataka</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                      <Calendar size={14} className="text-violet-400" />
                      <span>Currently in 3rd Semester</span>
                    </div>
                  </div>

                  {/* Grid stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                    {[
                      { label: 'Program', value: 'B.E.' },
                      { label: 'Branch', value: 'CS&E' },
                      { label: 'Semester', value: '3rd' },
                      { label: 'CGPA', value: '8.4' },
                    ].map((item) => (
                      <div key={item.label} className="glass-card p-3 text-center border-0">
                        <div className="text-violet-300 font-bold text-sm">{item.value}</div>
                        <div className="text-gray-600 text-xs mt-0.5">{item.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Relevant coursework */}
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Relevant Areas</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Programming in C',
                        'Data Structures',
                        'Object-Oriented Programming',
                        'Python Programming',
                        'Computer Networks',
                        'Database Management',
                        'Artificial Intelligence',
                        'Software Engineering',
                      ].map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1.5 bg-white/5 border border-white/8 rounded-lg text-xs text-gray-400 hover:border-violet-500/30 hover:text-violet-300 transition-colors duration-200"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
