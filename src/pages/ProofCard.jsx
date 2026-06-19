import { useEffect, useState } from 'react'
import { Printer } from 'lucide-react'
import { getWorker, getEntries, getStats } from '../data/store.js'
import StampBadge from '../components/StampBadge.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function ProofCard() {
  const { t } = useLanguage()
  const [worker, setWorker] = useState(null)
  const [entries, setEntries] = useState([])
  const [stats, setStats] = useState(null)

  useEffect(() => {
    setWorker(getWorker())
    setEntries(getEntries().filter((e) => e.status !== 'disputed'))
    setStats(getStats())
  }, [])

  if (!worker || !stats) return null

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="no-print flex justify-end mb-4">
        <button
          onClick={() => window.print()}
          className="focus-ring inline-flex items-center gap-2 bg-paper text-ink font-semibold rounded-full px-4 py-2.5 text-sm hover:brightness-95"
        >
          <Printer size={16} /> {t('proof.print')}
        </button>
      </div>

      <div className="ledger-page rounded-2xl shadow-ledger p-8 text-ink ledger-spine pl-10">
        <div className="flex items-start justify-between border-b border-maroon/20 pb-5 mb-5">
          <div>
            <div className="font-display text-2xl">{t('brand')}</div>
            <div className="text-ink/55 text-xs">{t('proof.subtitle')}</div>
          </div>
          <div className="text-right text-xs text-ink/55 font-mono">
            ID: {worker.workerId}
            <br />
            {t('proof.issued')}: {new Date().toISOString().slice(0, 10)}
          </div>
        </div>

        <div className="mb-6">
          <div className="font-semibold text-lg">{worker.name}</div>
          <div className="text-ink/60 text-sm">{worker.trade} · {worker.city}</div>
        </div>

        <div className="grid grid-cols-4 gap-3 mb-7 text-center">
          <Stat label={t('proof.stat.confirmedDays')} value={stats.confirmedCount} />
          <Stat label={t('proof.stat.employers')} value={stats.employerCount} />
          <Stat label={t('proof.stat.earnings')} value={`₹${stats.totalEarnings}`} />
          <Stat label={t('proof.stat.credit')} value={`${stats.creditScore}/100`} />
        </div>

        <div className="font-semibold text-sm mb-2">{t('proof.historyTitle')}</div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-ink/50 text-xs border-b border-maroon/20">
              <th className="py-1.5 pr-3">{t('proof.table.date')}</th>
              <th className="py-1.5 pr-3">{t('proof.table.employer')}</th>
              <th className="py-1.5 pr-3">{t('proof.table.hours')}</th>
              <th className="py-1.5 pr-3 text-right">{t('proof.table.status')}</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.id} className="border-b border-maroon/10">
                <td className="py-1.5 pr-3 font-mono text-xs">{e.date}</td>
                <td className="py-1.5 pr-3">{e.employerName}</td>
                <td className="py-1.5 pr-3">{e.hours}</td>
                <td className="py-1.5 pr-3 text-right">
                  <StampBadge status={e.status} size="sm" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="text-ink/45 text-[11px] mt-7 border-t border-maroon/15 pt-4">{t('proof.disclaimer')}</p>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="font-display text-xl">{value}</div>
      <div className="text-ink/50 text-[11px] mt-0.5">{label}</div>
    </div>
  )
}
