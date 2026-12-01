import React from 'react'
import { Users, Lightbulb, Clock, Zap, Award } from 'lucide-react'
import { useScrollRevealAll } from '../hooks/useScrollReveal'

const hackathonDetails = [
  {
    id: 1,
    title: 'Hackathon #1',
    label: 'First Hackathon',
    icon: '🚀',
    focus: 'Idea Development',
    description:
      'My first hackathon experience — where I learnt the fundamentals of rapid idea generation, working collaboratively under tight time constraints and transforming a concept into a working prototype.',
    skills: ['Teamwork', 'Idea Generation', 'Presentation'],
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 2,
    title: 'Hackathon #2',
    label: 'Second Hackathon',
    icon: '⚡',
    focus: 'Problem Solving',
    description:
      'Deepened my experience in collaborative problem-solving and solution development. Applied technical knowledge to work on a real challenge, enhancing both coding and teamwork skills.',
    skills: ['Problem Solving', 'Coding', 'Collaboration'],
    color: 'from-indigo-500 to-blue-600',
  },
  {
    id: 3,
    title: 'Hackathon #3',
    label: 'Third Hackathon',
    icon: '🏆',
    focus: 'Innovation',
    description:
      'Further refined skills in innovation and execution. Contributed to building solutions within competitive time frames, strengthening both technical ability and creative thinking.',
    skills: ['Innovation', 'Execution', 'Creative Thinking'],
    color: 'from-purple-500 to-pink-600',
  },
]

const stats = [
  { value: '3', label: 'Hackathons', icon: Award },
  { value: '∞', label: 'Ideas Generated', icon: Lightbulb },
  { value: '⏱', label: 'Time-bound Delivery', icon: Clock },
  { value: '👥', label: 'Collaborative Teams', icon: Users },
]

export default function Hackathons() {
  useScrollRevealAll('.hack-reveal')

  return (
    <section id="hackathons" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="hack-reveal reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-4">
            <Zap size={13} />
            <span>Competitive Experience</span>
          </div>
          <h2 className="hack-reveal reveal section-title gradient-text">Hackathon Experience</h2>
          <p className="hack-reveal reveal section-subtitle mx-auto">
            Three hackathons — each one sharpening my ability to build, collaborate and innovate under pressure.
          </p>
        </div>

        {/* Stats row */}
        <div className="hack-reveal reveal grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-5 text-center hover:border-violet-500/30 transition-all duration-300 hover:-translate-y-1 group">
              <stat.icon size={20} className="text-violet-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-2xl font-black gradient-text mb-1">{stat.value}</div>
              <div className="text-gray-500 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line — desktop */}
          <div className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-purple-500/30 to-transparent" />

          <div className="space-y-10">
            {hackathonDetails.map((hack, i) => (
              <div
                key={hack.id}
                className={`hack-reveal reveal relative flex flex-col md:flex-row items-center gap-6 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Card */}
                <div className="w-full md:w-5/12">
                  <div className="glass-card p-6 hover:border-violet-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/20 group">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${hack.color} flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        {hack.icon}
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">{hack.title}</h3>
                        <span className="text-violet-400 text-xs font-semibold uppercase tracking-wider">{hack.focus}</span>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{hack.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {hack.skills.map((s) => (
                        <span
                          key={s}
                          className="px-3 py-1 bg-violet-500/10 border border-violet-500/20 rounded-full text-xs text-violet-300 font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-2/12 justify-center">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${hack.color} flex items-center justify-center shadow-lg shadow-purple-900/40 border-2 border-dark-900 z-10`}>
                    <span className="text-sm font-bold text-white">{hack.id}</span>
                  </div>
                </div>

                {/* Spacer */}
                <div className="hidden md:block w-5/12" />
              </div>
            ))}
          </div>
        </div>

        {/* Key takeaways */}
        <div className="hack-reveal reveal mt-16 glass-card p-8 border border-violet-500/15">
          <h3 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
            <Lightbulb size={20} className="text-violet-400" />
            What I Gained
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: '🤝',
                title: 'Teamwork',
                desc: 'Collaborated with diverse teams to build solutions under pressure, learning to communicate ideas effectively.',
              },
              {
                icon: '💡',
                title: 'Innovation',
                desc: 'Developed the ability to think creatively and generate impactful ideas within tight time constraints.',
              },
              {
                icon: '⚡',
                title: 'Execution',
                desc: 'Learned to rapidly prototype and deliver functional solutions, managing tasks efficiently in competitive settings.',
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
