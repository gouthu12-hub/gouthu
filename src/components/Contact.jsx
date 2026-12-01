import React, { useState } from 'react'
import { Mail, Github, MapPin, Send, AlertCircle, User, MessageSquare, ExternalLink } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

function validate(f) {
  const e = {}
  if (!f.name.trim())    e.name    = 'Name is required.'
  if (!f.email.trim())   e.email   = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid email address.'
  if (!f.message.trim()) e.message = 'Message is required.'
  else if (f.message.trim().length < 10) e.message = 'Message must be at least 10 characters.'
  return e
}

export default function Contact() {
  const { dark } = useTheme()
  const [form, setForm]       = useState({ name: '', email: '', message: '' })
  const [errors, setErrors]   = useState({})
  const [submitted, setSubmitted] = useState(false)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    const sub  = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)
    window.location.href = `mailto:gouthami6030@gmail.com?subject=${sub}&body=${body}`
    setSubmitted(true)
  }

  const inputCls = (err) =>
    `w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 font-body
    ${dark
      ? `bg-dark-700 border ${err ? 'border-red-500/50' : 'border-white/8'} text-ink-primary placeholder-ink-muted focus:border-rose-gold/60 focus:bg-dark-600`
      : `bg-light-800 border ${err ? 'border-red-500/50' : 'border-ink-dark/12'} text-ink-dark placeholder-ink-mid focus:border-rose-gold/60 focus:bg-white`
    }`

  return (
    <section id="contact" className={`py-24 relative overflow-hidden ${dark ? 'bg-dark-800' : 'bg-light-900'}`}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal"><span className="section-label mb-4 inline-flex"><Mail size={12} />Get In Touch</span></div>
          <h2 className="reveal section-title mb-3">Contact Me</h2>
          <div className="rose-divider" />
          <p className="reveal dark:text-ink-secondary text-ink-mid mt-4 max-w-xl mx-auto">
            Interested in collaborating, mentoring or opportunities? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Info */}
          <div className="space-y-6">
            <div className="reveal">
              <h3 className={`font-hed font-bold text-xl mb-4 ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>Let's Connect</h3>
              <p className="dark:text-ink-secondary text-ink-mid leading-relaxed mb-6">
                Whether you have an internship, collaboration, hackathon invite or just want to connect —
                feel free to reach out. I'm always open to learning and growing through new connections.
              </p>
            </div>

            <div className="space-y-3">
              {[
                { icon: Mail,   label: 'Email',    val: 'gouthami6030@gmail.com', href: 'mailto:gouthami6030@gmail.com', ext: false },
                { icon: Github, label: 'GitHub',   val: 'github.com/gouthu12-hub', href: 'https://github.com/gouthu12-hub', ext: true },
                { icon: MapPin, label: 'Location', val: 'Shivamogga, Karnataka, India', href: null, ext: false },
              ].map((item, i) => (
                <div key={item.label} className={`reveal rounded-xl border border-rose-gold/12 hover:border-rose-gold/30 transition-all duration-300`} style={{ transitionDelay: `${i * 70}ms` }}>
                  {item.href ? (
                    <a href={item.href} target={item.ext ? '_blank' : '_self'} rel={item.ext ? 'noopener noreferrer' : ''} className={`flex items-center gap-4 p-4 rounded-xl group ${dark ? 'bg-dark-600' : 'bg-light-600'}`}>
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-gold/25 to-rose-soft/15 border border-rose-gold/25 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                        <item.icon size={16} className="text-rose-gold" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-lab text-xs uppercase tracking-wider text-rose-gold/70 mb-0.5">{item.label}</p>
                        <p className={`font-body text-sm truncate group-hover:text-rose-gold transition-colors ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>{item.val}</p>
                      </div>
                      {item.ext && <ExternalLink size={14} className="text-ink-muted ml-auto flex-shrink-0 group-hover:text-rose-gold transition-colors" />}
                    </a>
                  ) : (
                    <div className={`flex items-center gap-4 p-4 rounded-xl ${dark ? 'bg-dark-600' : 'bg-light-600'}`}>
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-gold/25 to-rose-soft/15 border border-rose-gold/25 flex items-center justify-center flex-shrink-0">
                        <item.icon size={16} className="text-rose-gold" />
                      </div>
                      <div>
                        <p className="font-lab text-xs uppercase tracking-wider text-rose-gold/70 mb-0.5">{item.label}</p>
                        <p className={`font-body text-sm ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>{item.val}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="reveal">
            <div className={`rounded-2xl border border-rose-gold/15 p-8 ${dark ? 'bg-dark-600' : 'bg-light-600'}`}>
              <h3 className={`font-hed font-bold text-lg mb-2 ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>Send a Message</h3>

              <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 mb-6">
                <AlertCircle size={14} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <p className="text-amber-300/80 text-xs leading-relaxed">
                  This form opens your email client. To enable direct sending, integrate EmailJS or Formspree.
                </p>
              </div>

              {submitted ? (
                <div className="text-center py-10">
                  <div className="text-5xl mb-4">✅</div>
                  <h4 className={`font-hed font-bold text-base mb-2 ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>Email Client Opened!</h4>
                  <p className="dark:text-ink-secondary text-ink-mid text-sm mb-6">Complete sending from your email app.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name:'', email:'', message:'' }) }} className="btn-outline-rose text-xs py-2 px-5">Send Another</button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4" noValidate>
                  <div>
                    <label className="font-lab text-xs tracking-wider uppercase dark:text-ink-secondary text-ink-mid flex items-center gap-1.5 mb-1.5"><User size={11} />Name</label>
                    <input type="text" name="name" value={form.name} onChange={onChange} placeholder="Your name" className={inputCls(errors.name)} />
                    {errors.name && <p className="mt-1 text-red-400 text-xs flex items-center gap-1"><AlertCircle size={10} />{errors.name}</p>}
                  </div>
                  <div>
                    <label className="font-lab text-xs tracking-wider uppercase dark:text-ink-secondary text-ink-mid flex items-center gap-1.5 mb-1.5"><Mail size={11} />Email</label>
                    <input type="email" name="email" value={form.email} onChange={onChange} placeholder="your@email.com" className={inputCls(errors.email)} />
                    {errors.email && <p className="mt-1 text-red-400 text-xs flex items-center gap-1"><AlertCircle size={10} />{errors.email}</p>}
                  </div>
                  <div>
                    <label className="font-lab text-xs tracking-wider uppercase dark:text-ink-secondary text-ink-mid flex items-center gap-1.5 mb-1.5"><MessageSquare size={11} />Message</label>
                    <textarea name="message" value={form.message} onChange={onChange} rows={5} placeholder="Tell me about the opportunity..." className={`${inputCls(errors.message)} resize-none`} />
                    {errors.message && <p className="mt-1 text-red-400 text-xs flex items-center gap-1"><AlertCircle size={10} />{errors.message}</p>}
                  </div>
                  <button type="submit" className="btn-rose w-full justify-center py-3">
                    <Send size={15} />Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
