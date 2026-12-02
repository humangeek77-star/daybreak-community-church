import React, { useState, useRef, useMemo } from 'react';
import {
  Heart,
  Check,
  Copy,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ShieldCheck,
  Lock,
  CreditCard,
  Mail,
  Package,
  Phone,
} from 'lucide-react';
import { donationsData } from '../data/donationsData';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';
import './DonationsPage.css';

export const DonationsPage: React.FC = () => {
  const faqJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: donationsData.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    }),
    []
  );

  usePageMeta({
    title: 'Online Giving & Donations | Daybreak Community Church — Lapel, IN',
    description:
      'Give online securely to Daybreak Community Church in Lapel, IN via PayPal, support Wednesday student hot meals, our Food Drop-Off Center, and missions.',
    canonicalPath: '/donations',
    jsonLd: faqJsonLd,
  });
  const [frequency, setFrequency] = useState<'One-Time' | 'Weekly' | 'Monthly'>('One-Time');
  const [amount, setAmount] = useState<number>(100);
  const [customInput, setCustomInput] = useState<string>('100');
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);
  const [fundId, setFundId] = useState<string>(donationsData.funds[0].id);
  const [coverFees, setCoverFees] = useState<boolean>(true);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const amountInputRef = useRef<HTMLInputElement | null>(null);

  const estimatedFee = Math.round(amount * 0.029 * 100) / 100;
  const appliedFee = coverFees ? estimatedFee : 0;
  const totalAmount = amount + appliedFee;
  const activeFund = donationsData.funds.find((f) => f.id === fundId) || donationsData.funds[0];

  const paypalCheckoutUrl = `${siteConfig.paypalDonateBaseUrl}&item_name=${encodeURIComponent(
    `Daybreak Community Church - ${activeFund.name} (${frequency})`
  )}&amount=${totalAmount.toFixed(2)}`;

  const handlePresetClick = (val: number) => {
    setIsCustomMode(false);
    setAmount(val);
    setCustomInput(String(val));
  };

  const handleCustomModeClick = () => {
    setIsCustomMode(true);
    setCustomInput('');
    setAmount(0);
    setTimeout(() => {
      amountInputRef.current?.focus();
    }, 0);
  };

  const handleCustomChange = (val: string) => {
    const cleaned = val.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
    setCustomInput(cleaned);
    const parsed = parseFloat(cleaned);
    const valid = !Number.isNaN(parsed) && parsed > 0 ? parsed : 0;
    setAmount(valid);
    setIsCustomMode(!donationsData.presetAmounts.includes(valid));
  };

  const copyValue = (val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  const wayIcons = [CreditCard, Mail, Package];

  return (
    <div className="donations-page">
      {/* 1. Dignified Deep Navy Top Band + Unified Two-Pane Giving Card */}
      <section className="give-banner-wrap">
        <div className="give-banner-top">
          <div className="container give-banner-inner">
            <span className="eyebrow" style={{ color: '#f6c982' }}>
              <Heart size={13} /> {donationsData.eyebrow}
            </span>
            <h1 className="give-display-h1">{donationsData.headline}</h1>
            <p className="give-lead">
              Your generosity supports Sunday worship, Wednesday student hot meals, our Food
              Donations Drop-Off Center, Recovery Programs, and missions across Lapel and beyond.
            </p>
          </div>
        </div>

        <div className="container">
          <div className="give-card-shell" role="region" aria-label="Online donation form">
            {/* Left Pane: Clean, Borderless Input Flow */}
            <div className="give-form-pane">
              <div className="give-freq-underline" role="tablist" aria-label="Giving frequency">
                {(['One-Time', 'Weekly', 'Monthly'] as const).map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    className={`give-freq-tab${frequency === freq ? ' active' : ''}`}
                    onClick={() => setFrequency(freq)}
                  >
                    {freq}
                  </button>
                ))}
              </div>

              <label
                htmlFor="custom-give-amount"
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: 'var(--muted)',
                  marginBottom: 4,
                }}
              >
                Enter any amount
              </label>

              <div
                className="give-amount-field"
                onClick={() => amountInputRef.current?.focus()}
              >
                <span className="give-currency-symbol">$</span>
                <input
                  ref={amountInputRef}
                  id="custom-give-amount"
                  type="text"
                  inputMode="decimal"
                  placeholder="0.00"
                  className="give-amount-input"
                  value={customInput}
                  onChange={(e) => handleCustomChange(e.target.value)}
                  aria-label="Enter any donation amount in US dollars"
                />
                <span className="give-currency-tag">USD</span>
              </div>

              <div className="give-chips-grid">
                {donationsData.presetAmounts.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`give-chip${!isCustomMode && amount === preset ? ' active' : ''}`}
                    onClick={() => handlePresetClick(preset)}
                  >
                    ${preset}
                  </button>
                ))}
                <button
                  type="button"
                  className={`give-chip${isCustomMode ? ' active' : ''}`}
                  onClick={handleCustomModeClick}
                >
                  Custom
                </button>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="giving-fund">Designate Ministry Area</label>
                <select
                  id="giving-fund"
                  className="form-input"
                  value={fundId}
                  onChange={(e) => setFundId(e.target.value)}
                >
                  {donationsData.funds.map((fund) => (
                    <option key={fund.id} value={fund.id}>
                      {fund.name}
                    </option>
                  ))}
                </select>
                <span style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 6 }}>
                  {activeFund.description}
                </span>
              </div>

              <label className="give-fee-clean">
                <input
                  type="checkbox"
                  checked={coverFees}
                  onChange={(e) => setCoverFees(e.target.checked)}
                />
                <span>
                  Cover 2.9% PayPal processing fee (<strong>+${estimatedFee.toFixed(2)}</strong>) so
                  100% of your gift goes directly to ministry.
                </span>
              </label>

              {amount > 0 ? (
                <a
                  href={paypalCheckoutUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '15px 24px', marginTop: 'auto' }}
                >
                  Continue to PayPal · ${totalAmount.toFixed(2)}
                  <ExternalLink size={16} />
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn-ink"
                  style={{ width: '100%', padding: '15px 24px', marginTop: 'auto' }}
                  onClick={() => amountInputRef.current?.focus()}
                >
                  Enter Any Amount Above to Give
                </button>
              )}
            </div>

            {/* Right Pane: Live Gift Summary & Scripture */}
            <aside className="give-summary-pane" aria-label="Gift summary">
              <div>
                <div className="give-summary-kicker">Gift Summary</div>
                <h2 className="give-summary-heading">Daybreak Community Church</h2>

                <div className="give-receipt-rows">
                  <div className="give-receipt-row">
                    <span>Frequency</span>
                    <strong>{frequency}</strong>
                  </div>
                  <div className="give-receipt-row">
                    <span>Ministry Area</span>
                    <strong>{activeFund.name}</strong>
                  </div>
                  <div className="give-receipt-row">
                    <span>Gift Amount</span>
                    <strong>${amount.toFixed(2)}</strong>
                  </div>
                  <div className="give-receipt-row">
                    <span>Processing Fee</span>
                    <strong>{coverFees ? `+$${estimatedFee.toFixed(2)}` : '$0.00'}</strong>
                  </div>
                </div>

                <div className="give-receipt-total">
                  <span style={{ fontWeight: 600, color: 'var(--ink)' }}>Total via PayPal</span>
                  <span className="give-receipt-total-val">${totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div>
                <div className="give-verse-clean">
                  <p>“{donationsData.scripture.quote}”</p>
                  <cite>— {donationsData.scripture.reference}</cite>
                </div>

                <div className="give-trust-list" style={{ marginTop: 18 }}>
                  <span className="give-trust-line">
                    <Lock size={14} style={{ color: 'var(--navy)' }} />
                    Encrypted PayPal Checkout ({donationsData.paypalEmail})
                  </span>
                  <span className="give-trust-line">
                    <ShieldCheck size={14} style={{ color: 'var(--navy)' }} />
                    Tax-deductible giving · Serving Lapel since 1998
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Unified Stewardship Impact Band */}
      <section className="give-section give-section-linen">
        <div className="container">
          <div className="give-section-head">
            <div style={{ maxWidth: 600 }}>
              <span className="eyebrow">Transparent Stewardship</span>
              <h2 className="give-h2">Where every gift makes an impact.</h2>
            </div>
            <p style={{ maxWidth: 420, fontSize: '0.94rem', color: 'var(--ink-soft)' }}>
              Every contribution supports weekly worship, Wednesday student hot meals, our local
              Food Donations Drop-Off Center, and global missions.
            </p>
          </div>

          <div className="give-unified-bar" aria-label="Ministry allocation chart">
            {donationsData.impactAllocations.map((seg) => (
              <div
                key={seg.label}
                className="give-unified-seg"
                style={{ width: `${seg.percentage}%`, background: seg.color }}
                title={`${seg.label}: ${seg.percentage}%`}
              />
            ))}
          </div>

          <div className="give-steward-grid">
            {donationsData.impactAllocations.map((item) => (
              <article className="give-steward-card" key={item.label}>
                <div className="give-steward-pct">
                  <span className="give-steward-dot" style={{ background: item.color }} />
                  {item.percentage}%
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.04rem',
                    fontWeight: 700,
                    color: 'var(--navy-deep)',
                    marginBottom: 8,
                  }}
                >
                  {item.label}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Other Ways to Give */}
      <section className="give-section">
        <div className="container">
          <span className="eyebrow">Additional Giving Options</span>
          <h2 className="give-h2">More ways to support Daybreak & Lapel.</h2>

          <div className="give-ways-grid">
            {donationsData.otherWays.map((way, idx) => {
              const Icon = wayIcons[idx] || Heart;
              return (
                <article className="give-way-card" key={way.id}>
                  <div>
                    <div className="give-way-icon">
                      <Icon size={21} />
                    </div>
                    <div
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--accent)',
                        marginBottom: 4,
                      }}
                    >
                      {way.badge}
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: 'var(--navy-deep)',
                        marginBottom: 8,
                      }}
                    >
                      {way.title}
                    </h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--ink-soft)', lineHeight: 1.62 }}>
                      {way.detail}
                    </p>
                  </div>

                  <div>
                    {way.copyValue ? (
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => copyValue(way.copyValue!)}
                      >
                        {copiedText ? <Check size={14} /> : <Copy size={14} />}
                        {copiedText ? 'Copied Email!' : way.actionLabel}
                      </button>
                    ) : way.externalUrl ? (
                      <a
                        href={way.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline btn-sm"
                      >
                        {way.actionLabel} <ExternalLink size={14} />
                      </a>
                    ) : (
                      <a href={siteConfig.contact.phoneHref} className="btn btn-outline btn-sm">
                        <Phone size={14} /> {way.actionLabel}
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Two-Column Giving FAQs */}
      <section className="give-section give-section-linen" style={{ borderBottom: 'none' }}>
        <div className="container give-faq-grid">
          <div className="give-help-card">
            <span className="eyebrow" style={{ marginBottom: 8 }}>
              Need Assistance?
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.55rem',
                fontWeight: 700,
                color: 'var(--navy-deep)',
                marginBottom: 10,
              }}
            >
              Questions about giving or receipts?
            </h2>
            <p style={{ fontSize: '0.92rem', color: 'var(--ink-soft)', marginBottom: 20 }}>
              Our church office is happy to help with annual statements, designated gifts, or
              in-kind food donations.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a href={siteConfig.contact.phoneHref} className="btn btn-ink btn-sm">
                <Phone size={14} /> Call {siteConfig.contact.phone}
              </a>
              <a href={`mailto:${donationsData.paypalEmail}`} className="btn btn-outline btn-sm">
                <Mail size={14} /> Email Giving Team
              </a>
            </div>
          </div>

          <div>
            <span className="eyebrow">Clarity & Accountability</span>
            <h2 className="give-h2" style={{ marginBottom: 18 }}>
              Frequently Asked Questions
            </h2>

            <div style={{ borderTop: '1px solid var(--border)' }}>
              {donationsData.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div className="give-faq-item" key={faq.question}>
                    <button
                      type="button"
                      className="give-faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    {isOpen && <div className="give-faq-answer">{faq.answer}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
