import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PlusCircle, ScrollText } from 'lucide-react'
import { getWorker, getEntries, getStats } from '../data/store.js'
import LedgerRow from '../components/LedgerRow.jsx'
import StatCard from '../components/StatCard.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Dashboard() {
  const { t } = useLanguage()
  const [worker, setWorker] = useState(null)
  const [entries, setEntries] = useState([])
  const [stats, setStats] = useState(null)

  useEffect(() => {
    setWorker(getWorker())
    setEntries(getEntries())
    setStats(getStats())
  }, [])

  if (!worker || !stats) return null

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 text-paper">
      <div className="flex flex-wrap items-start justify-between gap-6 mb-8">
        <div>
          <div className="text-paper/50 text-xs font-mono mb-1">{worker.workerId}</div>
          <h1 className="font-display text-3xl">{worker.name}</h1>
          <p className="text-paper/60 text-sm mt-1">
            {worker.trade} · {worker.city}
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/log"
            className="focus-ring inline-flex items-center gap-2 bg-stamp-amber text-ink font-semibold rounded-full px-4 py-2.5 text-sm hover:brightness-110 transition"
          >
            <PlusCircle size={16} /> {t('dashboard.logBtn')}
          </Link>
          <Link
            to="/proof"
            className="focus-ring inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-2.5 text-sm hover:bg-white/5 transition"
          >
            <ScrollText size={16} /> {t('dashboard.proofBtn')}
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
        <StatCard label={t('dashboard.stat.confirmedDays')} value={stats.confirmedCount} accent="text-stamp-green" />
        <StatCard label={t('dashboard.stat.pending')} value={stats.pendingCount} accent="text-stamp-amber" />
        <StatCard label={t('dashboard.stat.employers')} value={stats.employerCount} />
        <StatCard label={t('dashboard.stat.earned')} value={`₹${stats.totalEarnings}`} />
        <StatCard label={t('dashboard.stat.credit')} value={`${stats.creditScore}/100`} accent="text-stamp-amber" />
      </div>

      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display text-lg">{t('dashboard.ledgerTitle')}</h2>
        <span className="text-paper/45 text-xs">{entries.length} {t('dashboard.entries')}</span>
      </div>

      <div className="ledger-page rounded-2xl shadow-ledger overflow-hidden">
        {entries.length === 0 ? (
          <div className="p-8 text-center text-ink/60 text-sm">{t('dashboard.empty')}</div>
        ) : (
          entries.map((entry) => <LedgerRow key={entry.id} entry={entry} />)
        )}
      </div>
    </div>
  )
}
