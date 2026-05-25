import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import Onboarding from './components/Onboarding'
import FrontPane from './components/FrontPane'
import RearPane from './components/RearPane'
import TiresPane from './components/TiresPane'
import LogPane from './components/LogPane'
import Toast, { useToast } from './components/Toast'
import { IconFront, IconRear, IconTire, IconHistory, IconSave, IconEbike } from './components/Icons'

const TABS = [
  { id: 'front', label: 'Front', Icon: IconFront },
  { id: 'rear',  label: 'Rear',  Icon: IconRear  },
  { id: 'tires', label: 'Tires', Icon: IconTire  },
  { id: 'log',   label: 'Log',   Icon: IconHistory },
]

const EMPTY_FIELDS = {
  // Front
  fPsi: '', fTravel: '', fSag: '', fHsc: '', fLsc: '', fHsr: '', fLsr: '',
  _fModelKey: '', _fWtIdx: -1, _fTvMm: 0, _fTokens: 0, _fPsiNote: '',
  // Rear
  rPsi: '', rSpring: '', rTravel: '', rSag: '', rHsc: '', rLsc: '', rHsr: '', rLsr: '',
  _rModelKey: '', _rBrIdx: -1, _rSizeIdx: -1, _rIsTrun: false, _rTokens: 0,
  _rPsiNote: '', _rStroke: 0, _rSpringType: 'air',
  // Tires / meta
  tFront: '', tRear: '', location: '', notes: '', rideTags: [],
}

export default function App() {
  const [bikeName, setBikeName] = useLocalStorage('bikeName', '')
  const [isEbike, setIsEbike]   = useLocalStorage('isEbike', false)
  const [log, setLog]           = useLocalStorage('suspLog_v1', [])
  const [fields, setFields]     = useState(EMPTY_FIELDS)
  const [activeTab, setActiveTab] = useState('front')
  const { show: showToast, message, visible } = useToast()

  const showOnboard = !bikeName

  function handleOnboardComplete(name) {
    setBikeName(name || 'My Bike')
  }

  function toggleEbike() {
    setIsEbike(prev => !prev)
  }

  function saveSetup() {
    const entry = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      bike: bikeName,
      isEbike,
      forkKey: fields._fModelKey,
      shockKey: fields._rModelKey,
      fTokens: fields._fTokens || 0,
      rTokens: fields._rTokens || 0,
      fPsi: fields.fPsi, fTravel: fields.fTravel, fSag: fields.fSag,
      fHsc: fields.fHsc, fLsc: fields.fLsc, fHsr: fields.fHsr, fLsr: fields.fLsr,
      rPsi: fields.rPsi, rSpring: fields.rSpring,
      rTravel: fields.rTravel, rSag: fields.rSag,
      rHsc: fields.rHsc, rLsc: fields.rLsc, rHsr: fields.rHsr, rLsr: fields.rLsr,
      tFront: fields.tFront, tRear: fields.tRear,
      location: fields.location, notes: fields.notes,
      rideTags: fields.rideTags || [],
    }
    setLog(prev => [entry, ...prev])
    showToast('Setup saved')
  }

  function loadEntry(i) {
    const e = log[i]
    setFields({
      ...EMPTY_FIELDS,
      fPsi: e.fPsi, fTravel: e.fTravel, fSag: e.fSag,
      fHsc: e.fHsc, fLsc: e.fLsc, fHsr: e.fHsr, fLsr: e.fLsr,
      _fModelKey: e.forkKey || '', _fTokens: e.fTokens || 0,
      rPsi: e.rPsi, rSpring: e.rSpring,
      rTravel: e.rTravel, rSag: e.rSag,
      rHsc: e.rHsc, rLsc: e.rLsc, rHsr: e.rHsr, rLsr: e.rLsr,
      _rModelKey: e.shockKey || '', _rTokens: e.rTokens || 0,
      tFront: e.tFront, tRear: e.tRear,
      location: e.location, notes: e.notes, rideTags: e.rideTags || [],
    })
    setActiveTab('front')
    showToast('Setup loaded')
  }

  function deleteEntry(id) {
    setLog(prev => prev.filter(e => e.id !== id))
    showToast('Deleted')
  }

  return (
    <>
      {showOnboard && <Onboarding onComplete={handleOnboardComplete} />}

      <div className="app">
        {/* Top bar */}
        <div className="topbar">
          <div className="topbar-left">
            <input
              className="bike-inp"
              type="text"
              value={bikeName}
              onChange={e => setBikeName(e.target.value)}
              placeholder="Tap to name your bike…"
            />
            <div className="topbar-sub">Tap name to edit</div>
          </div>
          <div className="topbar-right">
            <button
              className={`btn-ebike${isEbike ? ' on' : ''}`}
              onClick={toggleEbike}
            >
              <IconEbike /> eBike
            </button>
            <button className="btn-save" onClick={saveSetup}>
              <IconSave /> Save
            </button>
          </div>
        </div>

        {/* eBike notice */}
        {isEbike && (
          <div className="ebike-notice show">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <span>eBike mode ON — PSI +12 psi (fork) and +10 psi (shock) for motor + battery weight. Compression adjusted accordingly.</span>
          </div>
        )}

        {/* Tab bar */}
        <div className="tab-bar">
          {TABS.map(({ id, label, Icon }) => (
            <div
              key={id}
              className={`tab${activeTab === id ? ' active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              <Icon />
              {label}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="content">
          <div className={`pane${activeTab === 'front' ? ' active' : ''}`} id="pane-front">
            <FrontPane isEbike={isEbike} fields={fields} setFields={setFields} />
          </div>
          <div className={`pane${activeTab === 'rear' ? ' active' : ''}`} id="pane-rear">
            <RearPane isEbike={isEbike} fields={fields} setFields={setFields} />
          </div>
          <div className={`pane${activeTab === 'tires' ? ' active' : ''}`} id="pane-tires">
            <TiresPane fields={fields} setFields={setFields} onSave={saveSetup} />
          </div>
          <div className={`pane${activeTab === 'log' ? ' active' : ''}`} id="pane-log">
            <LogPane log={log} onLoad={loadEntry} onDelete={deleteEntry} />
          </div>
        </div>
      </div>

      <Toast message={message} visible={visible} />
    </>
  )
}
