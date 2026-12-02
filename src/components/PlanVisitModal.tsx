import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, Heart, Users } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface PlanVisitModalProps {
  open: boolean;
  onClose: () => void;
}

export const PlanVisitModal: React.FC<PlanVisitModalProps> = ({ open, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(siteConfig.serviceTimes[0].label);
  const [bringingKids, setBringingKids] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setBringingKids(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={resetAndClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={resetAndClose}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '16px 4px' }}>
            <CheckCircle2
              size={52}
              style={{ color: 'var(--accent)', margin: '0 auto 14px' }}
            />
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                lineHeight: 1.15,
                marginBottom: 10,
              }}
            >
              We can’t wait to welcome you, {name.split(' ')[0] || 'friend'}!
            </h3>
            <p style={{ color: 'var(--ink-soft)', marginBottom: 22 }}>
              Pastor Andrew Cole and the Daybreak family look forward to greeting you at{' '}
              <strong>1219 N Main St, Lapel</strong> for <strong>{service}</strong>. Have questions
              before Sunday? Call us anytime at{' '}
              <a href={siteConfig.contact.phoneHref} style={{ textDecoration: 'underline' }}>
                {siteConfig.contact.phone}
              </a>
              .
            </p>
            <button type="button" className="btn btn-primary" onClick={resetAndClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow" style={{ marginBottom: 8 }}>
              <Calendar size={14} /> Lapel, Indiana • 1219 N Main St
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.1rem',
                lineHeight: 1.1,
                marginBottom: 10,
              }}
            >
              Plan Your Visit to Daybreak
            </h3>
            <p style={{ color: 'var(--ink-soft)', fontSize: '0.94rem', marginBottom: 22 }}>
              Pastor Andrew Cole welcomes you! Let us know you’re coming to our Sunday 10:45 AM
              gathering or Wednesday 6:00 PM classes so we can greet you at the doors.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
                marginBottom: 22,
                padding: 14,
                borderRadius: 12,
                background: 'var(--bg-alt)',
                fontSize: '0.82rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Heart size={16} style={{ color: 'var(--accent)' }} />
                <span>Warm, welcoming church family</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Users size={16} style={{ color: 'var(--accent)' }} />
                <span>Kid’s Club & Amped Teens</span>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="visit-name">Full Name</label>
                  <input
                    id="visit-name"
                    className="form-input"
                    required
                    placeholder="Jordan Taylor"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="visit-email">Email Address</label>
                  <input
                    id="visit-email"
                    type="email"
                    className="form-input"
                    required
                    placeholder="jordan@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="visit-service">Which Gathering Will You Visit?</label>
                <select
                  id="visit-service"
                  className="form-input"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  {siteConfig.serviceTimes.map((s) => (
                    <option key={s.label} value={`${s.label} (${s.time})`}>
                      {s.time} — {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: '0.9rem',
                  marginBottom: 22,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={bringingKids}
                  onChange={(e) => setBringingKids(e.target.checked)}
                />
                <span>
                  I’m bringing kids or teens (Kid’s Club K–6th & Amped Teens 7–12th)
                </span>
              </label>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Reserve My Welcome Spot
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
