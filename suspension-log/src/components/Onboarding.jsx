import { useState } from 'react'

export default function Onboarding({ onComplete }) {
  const [name, setName] = useState('')

  const handleSubmit = () => onComplete(name.trim())

  return (
    <div className="onboard">
      <div className="onboard-card">
        <div className="onboard-icon">🚵</div>
        <div className="onboard-title">Suspension Log</div>
        <div className="onboard-sub">
          Enter your bike's name to get started. You can change it anytime.
        </div>
        <input
          className="onboard-inp"
          type="text"
          placeholder="e.g. Transition Repeater PT"
          maxLength={40}
          autoComplete="off"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          autoFocus
        />
        <button className="onboard-btn" onClick={handleSubmit}>
          Let's ride →
        </button>
        <button className="onboard-skip" onClick={() => onComplete('')}>
          Skip for now
        </button>
      </div>
    </div>
  )
}
