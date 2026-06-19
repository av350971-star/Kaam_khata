import { Link, useLocation } from 'react-router-dom'
import { BookText, PlusCircle, ScrollText, Home, Languages } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Navbar() {
  const { pathname } = useLocation()
  const { lang, setLang, t } = useLanguage()

  const LINKS = [
    { to: '/', label: t('nav.home'), icon: Home },
    { to: '/dashboard', label: t('nav.dashboard'), icon: BookText },
    { to: '/log', label: t('nav.log'), icon: PlusCircle },
    { to: '/proof', label: t('nav.proof'), icon: ScrollText },
  ]

  return (
    <header className="no-print sticky top-0 z-20 bg-ink/95 backdrop-blur border-b border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 gap-3">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="stamp stamp-confirmed !rotate-0 px-2.5 py-1 text-[11px]">KK</span>
          <span className="font-display text-paper text-lg tracking-wide hidden sm:inline">{t('brand')}</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
          {LINKS.map(({ to, label, icon: Icon }) => {
            const active = pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={`focus-ring flex items-center gap-1.5 rounded-full px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-paper text-ink font-semibold'
                    : 'text-paper/70 hover:text-paper hover:bg-white/5'
                }`}
              >
                <Icon size={15} />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            )
          })}
        </nav>
        <button
          onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
          className="focus-ring shrink-0 flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-paper hover:bg-white/5 transition-colors"
          title="Change language"
        >
          <Languages size={14} />
          {lang === 'hi' ? 'EN' : 'हिं'}
        </button>
      </div>
    </header>
  )
}
