import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Camera, Mic, MessageCircle, Copy, Check, ArrowRight } from 'lucide-react'
import { addEntry, buildWhatsAppConfirmLink } from '../data/store.js'
import { useLanguage } from '../context/LanguageContext.jsx'

const todayStr = () => new Date().toISOString().slice(0, 10)

export default function LogWork() {
  const { t, lang } = useLanguage()
  const [form, setForm] = useState({
    date: todayStr(),
    employerName: '',
    employerPhone: '',
    hours: '',
    wagePerHour: '',
    note: '',
    photo: null,
  })
  const [listening, setListening] = useState(false)
  const [submittedEntry, setSubmittedEntry] = useState(null)
  const [copied, setCopied] = useState(false)
  const recognitionRef = useRef(null)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handlePhoto = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setForm((f) => ({ ...f, photo: reader.result }))
    reader.readAsDataURL(file)
  }

  const toggleVoiceNote = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      alert(t('logwork.voiceUnsupported'))
      return
    }
    if (listening) {
      recognitionRef.current?.stop()
      return
    }
    const recognition = new SpeechRecognition()
    recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN'
    recognition.interimResults = false
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setForm((f) => ({ ...f, note: f.note ? `${f.note} ${transcript}` : transcript }))
    }
    recognition.onend = () => setListening(false)
    recognition.onerror = () => setListening(false)
    recognitionRef.current = recognition
    recognition.start()
    setListening(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.employerName || !form.employerPhone || !form.hours) return
    const entry = addEntry({
      date: form.date,
      employerName: form.employerName,
      employerPhone: form.employerPhone.replace(/\D/g, '').slice(-10),
      hours: Number(form.hours),
      wagePerHour: form.wagePerHour ? Number(form.wagePerHour) : 0,
      note: form.note,
      photo: form.photo,
    })
    setSubmittedEntry(entry)
  }

  if (submittedEntry) {
    const confirmUrl = `${window.location.origin}/confirm/${submittedEntry.id}`
    const waLink = buildWhatsAppConfirmLink(submittedEntry, confirmUrl)
    return (
      <div className="max-w-md mx-auto px-6 py-16 text-paper text-center">
        <div className="stamp stamp-pending mx-auto px-4 py-1.5 text-xs mb-6">{t('status.pending')}</div>
        <h1 className="font-display text-2xl mb-2">{t('logwork.success.title')}</h1>
        <p className="text-paper/65 text-sm mb-8">{t('logwork.success.body')}</p>
        <a
          href={waLink}
          target="_blank"
          rel="noreferrer"
          className="focus-ring w-full inline-flex items-center justify-center gap-2 bg-stamp-green text-white font-semibold rounded-full px-5 py-3 text-sm mb-3"
        >
          <MessageCircle size={16} /> {t('logwork.success.whatsapp')}
        </a>
        <button
          onClick={() => {
            navigator.clipboard.writeText(confirmUrl)
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          }}
          className="focus-ring w-full inline-flex items-center justify-center gap-2 border border-white/20 rounded-full px-5 py-3 text-sm mb-8 hover:bg-white/5"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? t('logwork.success.copied') : t('logwork.success.copy')}
        </button>
        <div className="flex items-center justify-center gap-4 text-sm">
          <Link to="/dashboard" className="focus-ring text-paper/70 hover:text-paper underline">
            {t('logwork.success.dashboard')}
          </Link>
          <button
            onClick={() => {
              setSubmittedEntry(null)
              setForm({ date: todayStr(), employerName: '', employerPhone: '', hours: '', wagePerHour: '', note: '', photo: null })
            }}
            className="focus-ring text-paper/70 hover:text-paper underline"
          >
            {t('logwork.success.another')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-12 text-paper">
      <h1 className="font-display text-2xl mb-1">{t('logwork.title')}</h1>
      <p className="text-paper/60 text-sm mb-8">{t('logwork.subtitle')}</p>

      <form onSubmit={handleSubmit} className="ledger-page rounded-2xl shadow-ledger p-6 text-ink space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <Field label={t('logwork.date')} required>
            <input type="date" required value={form.date} onChange={update('date')} className="kk-input" />
          </Field>
          <Field label={t('logwork.hours')} required>
            <input
              type="number"
              min="0"
              max="24"
              step="0.5"
              required
              placeholder="8"
              value={form.hours}
              onChange={update('hours')}
              className="kk-input"
            />
          </Field>
        </div>

        <Field label={t('logwork.employerName')} required>
          <input
            type="text"
            required
            placeholder={t('logwork.employerNamePh')}
            value={form.employerName}
            onChange={update('employerName')}
            className="kk-input"
          />
        </Field>

        <Field label={t('logwork.employerPhone')} required>
          <input
            type="tel"
            required
            placeholder={t('logwork.employerPhonePh')}
            value={form.employerPhone}
            onChange={update('employerPhone')}
            className="kk-input"
          />
        </Field>

        <Field label={t('logwork.wage')}>
          <input
            type="number"
            min="0"
            placeholder="60"
            value={form.wagePerHour}
            onChange={update('wagePerHour')}
            className="kk-input"
          />
        </Field>

        <Field label={t('logwork.note')}>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder={t('logwork.notePh')}
              value={form.note}
              onChange={update('note')}
              className="kk-input flex-1"
            />
            <button
              type="button"
              onClick={toggleVoiceNote}
              className={`focus-ring shrink-0 rounded-lg px-3 flex items-center justify-center border ${
                listening ? 'bg-stamp-rust text-white border-stamp-rust' : 'border-ink/15 text-ink/60 hover:bg-ink/5'
              }`}
              title="Voice note"
            >
              <Mic size={16} />
            </button>
          </div>
          {listening && <div className="text-xs text-stamp-rust mt-1">{t('logwork.listening')}</div>}
        </Field>

        <Field label={t('logwork.photo')}>
          <label className="focus-ring flex items-center gap-2 border border-dashed border-ink/25 rounded-lg px-3 py-2.5 text-sm text-ink/60 cursor-pointer hover:bg-ink/5">
            <Camera size={16} />
            {form.photo ? t('logwork.photoChosen') : t('logwork.photoUpload')}
            <input type="file" accept="image/*" capture="environment" onChange={handlePhoto} className="hidden" />
          </label>
        </Field>

        <button
          type="submit"
          className="focus-ring w-full inline-flex items-center justify-center gap-2 bg-maroon text-white font-semibold rounded-full px-5 py-3 text-sm hover:bg-maroon-dark transition"
        >
          {t('logwork.submit')} <ArrowRight size={16} />
        </button>
      </form>

      <style>{`.kk-input { width: 100%; border: 1px solid rgba(20,27,48,0.15); border-radius: 0.5rem; padding: 0.55rem 0.75rem; background: rgba(255,255,255,0.5); font-size: 0.875rem; } .kk-input:focus { outline: 2px solid #D98E2B; outline-offset: 1px; }`}</style>
    </div>
  )
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-ink/70 mb-1.5 block">
        {label} {required && <span className="text-maroon">*</span>}
      </span>
      {children}
    </label>
  )
}
