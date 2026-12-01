import React from 'react'
import { Award, CheckCircle, BookOpen, GraduationCap } from 'lucide-react'

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden dark:bg-dark-700 bg-[#F0EBE7]">
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right,transparent,rgba(168,121,105,0.3),transparent)' }} />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="text-center mb-16">
          <div className="reveal"><span className="section-label mb-4 inline-flex">Credentials</span></div>
          <h2 className="reveal section-title dark:text-ink-primary text-[#252225] mb-3">Certifications &amp; Education</h2>
          <div className="rose-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">

          {/* Cert */}
          <div className="reveal rounded-2xl dark:bg-dark-600 bg-white overflow-hidden transition-all duration-300 hover:shadow-rose-md"
            style={{ border: '1px solid rgba(168,121,105,0.2)' }}>
            <div className="h-1" style={{ background: 'linear-gradient(to right,#A87969,#D9B4A7)' }} />
            <div className="p-7">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(168,121,105,0.12)', border: '1px solid rgba(168,121,105,0.25)' }}>
                  <Award size={22} style={{ color: '#A87969' }} />
                </div>
                <div>
                  <h3 className="font-hed font-bold text-base mb-1 dark:text-ink-primary text-[#252225]">Introduction to Artificial Intelligence</h3>
                  <div className="flex items-center gap-2">
                    <BookOpen size={12} style={{ color: 'rgba(168,121,105,0.7)' }} />
                    <span className="font-lab text-xs tracking-wider uppercase" style={{ color: 'rgba(168,121,105,0.7)' }}>Online Course</span>
                  </div>
                </div>
              </div>
              <p className="dark:text-ink-secondary text-[#716965] text-sm leading-relaxed mb-5">
                Completed a foundational course covering core AI concepts — machine learning basics, neural networks, problem framing and practical applications.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {['Machine Learning Basics','AI Fundamentals','Neural Networks','Problem Framing'].map(t => <span key={t} className="skill-tag">{t}</span>)}
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 w-fit rounded-full" style={{ background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.25)' }}>
                <CheckCircle size={13} style={{ color: '#4ADE80' }} />
                <span className="font-lab text-xs tracking-wider uppercase font-semibold" style={{ color: '#4ADE80' }}>Completed</span>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="reveal rounded-2xl dark:bg-dark-600 bg-white overflow-hidden transition-all duration-300 hover:shadow-rose-md"
            style={{ border: '1px solid rgba(168,121,105,0.2)' }}>
            <div className="h-1" style={{ background: 'linear-gradient(to right,#8B5E50,#A87969)' }} />
            <div className="p-7">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(168,121,105,0.12)', border: '1px solid rgba(168,121,105,0.25)' }}>
                  <GraduationCap size={22} style={{ color: '#A87969' }} />
                </div>
                <div>
                  <h3 className="font-hed font-bold text-base mb-1 dark:text-ink-primary text-[#252225]">B.E. Computer Science &amp; Engineering</h3>
                  <div className="flex items-center gap-2">
                    <BookOpen size={12} style={{ color: 'rgba(168,121,105,0.7)' }} />
                    <span className="font-lab text-xs tracking-wider uppercase" style={{ color: 'rgba(168,121,105,0.7)' }}>PESITM, Shivamogga</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[['Degree','B.E.'],['Branch','CS&E'],['Semester','3rd'],['CGPA','8.4']].map(([l,v]) => (
                  <div key={l} className="rounded-xl px-3 py-2.5 dark:bg-dark-700 bg-[#F0EBE7]" style={{ border: '1px solid rgba(168,121,105,0.12)' }}>
                    <p className="font-lab text-xs uppercase tracking-wider mb-0.5" style={{ color: 'rgba(168,121,105,0.6)' }}>{l}</p>
                    <p className="font-hed font-bold text-sm dark:text-ink-primary text-[#252225]">{v}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {['Data Structures','OOP','OS','AI','Software Engineering'].map(t => <span key={t} className="skill-tag">{t}</span>)}
              </div>
            </div>
          </div>

        </div>

        <div className="reveal mt-8 text-center">
          <p className="dark:text-ink-muted text-[#716965] text-sm italic font-dis">Continuously learning — more certifications in progress.</p>
        </div>

      </div>
    </section>
  )
}
