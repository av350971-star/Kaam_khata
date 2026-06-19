import { Link } from 'react-router-dom'
import { Camera, MessageCircleHeart, ScrollText, ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

const ICONS = [Camera, MessageCircleHeart, ScrollText]

export default function Home() {
  const { t } = useLanguage()
  const stats = t('home.stats')
  const steps = t('home.steps')

  return (
    <div className="text-paper">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-20">
        <div className="flex items-center gap-3 mb-6">
          <span className="stamp stamp-confirmed px-3 py-1 text-xs">{t('brand').toUpperCase()}</span>
          <span className="text-paper/50 text-xs font-mono">{t('home.tag')}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl leading-[1.1] max-w-3xl">
          {t('home.title1')} <span className="text-stamp-amber">{t('home.title2')}</span>
        </h1>
        <p className="mt-5 text-paper/70 max-w-xl text-base sm:text-lg">{t('home.body')}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/log"
            className="focus-ring inline-flex items-center gap-2 bg-stamp-amber text-ink font-semibold rounded-full px-5 py-3 text-sm hover:brightness-110 transition"
          >
            {t('home.ctaLog')} <ArrowRight size={16} />
          </Link>
          <Link
            to="/dashboard"
            className="focus-ring inline-flex items-center gap-2 border border-white/20 text-paper rounded-full px-5 py-3 text-sm hover:bg-white/5 transition"
          >
            {t('home.ctaDashboard')}
          </Link>
        </div>
      </section>

      {/* Problem stats */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map(([n, label]) => (
            <div key={label}>
              <div className="font-display text-3xl text-stamp-amber">{n}</div>
              <div className="text-paper/55 text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="font-display text-2xl mb-8">{t('home.howTitle')}</h2>
        <div className="ledger-page rounded-2xl shadow-ledger overflow-hidden text-ink">
          {steps.map((step, i) => {
            const Icon = ICONS[i]
            return (
              <div
                key={step.title}
                className={`flex gap-5 px-6 py-6 ${i !== steps.length - 1 ? 'border-b border-maroon/15' : ''}`}
              >
                <div className="font-mono text-maroon/50 text-sm pt-1">{String(i + 1).padStart(2, '0')}</div>
                <div className="w-10 h-10 rounded-full bg-maroon/10 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-maroon" />
                </div>
                <div>
                  <div className="font-semibold">{step.title}</div>
                  <div className="text-ink/65 text-sm mt-1 max-w-md">{step.body}</div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <div className="font-display text-xl">{t('home.bottomTitle')}</div>
            <p className="text-paper/60 text-sm mt-1">{t('home.bottomBody')}</p>
          </div>
          <Link
            to="/dashboard"
            className="focus-ring inline-flex items-center gap-2 bg-paper text-ink font-semibold rounded-full px-5 py-3 text-sm hover:brightness-95 transition shrink-0"
          >
            {t('home.bottomCta')} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
