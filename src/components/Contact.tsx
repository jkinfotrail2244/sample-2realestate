import { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  COMPANY_CONTACT,
  validateInquiryForm,
  type InquiryFormData,
  type SubmittedInquiry,
} from '../utils/landCatalog';

interface ContactProps {
  preselectedLandType?: string;
  preselectedLocation?: string;
  initialMode?: 'inquiry' | 'visit';
  preselectedParcelName?: string;
}

const LAND_TYPE_OPTIONS = [
  'Residential Land',
  'Commercial Land',
  'Investment Land',
  'Agricultural Land',
  'Coastal & Scenic Land',
  'Other',
];

const BUDGET_OPTIONS = [
  'Under $500,000',
  '$500,000 – $1,500,000',
  '$1,500,000 – $3,000,000',
  '$3,000,000+',
];

const MAP_CORRIDORS = [
  {
    id: 'colombo-07',
    label: 'Colombo 07 Ridge',
    cx: 135,
    cy: 112,
    locationValue: 'Colombo 07 Corridor',
  },
  {
    id: 'port-gateway',
    label: 'Port Gateway',
    cx: 112,
    cy: 76,
    locationValue: 'Port Gateway Arterial',
  },
  {
    id: 'central-highlands',
    label: 'Central Highlands',
    cx: 245,
    cy: 84,
    locationValue: 'Central Highlands',
  },
  {
    id: 'southern-coast',
    label: 'Southern Coast',
    cx: 185,
    cy: 205,
    locationValue: 'Southern Coast',
  },
];

const STORAGE_KEY = 'luxonn_inquiries_v1';

export function Contact({
  preselectedLandType,
  preselectedLocation,
  initialMode = 'inquiry',
  preselectedParcelName,
}: ContactProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    landType: preselectedLandType || 'Residential Land',
    preferredLocation: preselectedLocation || '',
    budgetRange: '$500,000 – $1,500,000',
    message: preselectedParcelName
      ? `Interested in ${preselectedParcelName}. Please share survey plan and title summary.`
      : '',
    mode: initialMode,
    preferredDate: '',
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof InquiryFormData, string>>
  >({});
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmittedInquiry | null>(null);
  const [savedCount, setSavedCount] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return 0;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      landType: preselectedLandType || prev.landType,
      preferredLocation: preselectedLocation ?? prev.preferredLocation,
      mode: initialMode,
      message: preselectedParcelName
        ? `Interested in ${preselectedParcelName}. Please share survey plan and title summary.`
        : prev.message,
    }));
  }, [preselectedLandType, preselectedLocation, initialMode, preselectedParcelName]);

  const handleChange = (
    field: keyof InquiryFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const record: SubmittedInquiry = {
      ...formData,
      referenceId: `LX-${Math.floor(100000 + Math.random() * 900000)}`,
      submittedAt: new Date().toLocaleString(),
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const existing = raw ? JSON.parse(raw) : [];
      const updated = Array.isArray(existing) ? [record, ...existing] : [record];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSavedCount(updated.length);
    } catch {
      // Ignore storage restrictions
    }

    setSubmittedRecord(record);
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.26em] text-[#D4A95F] uppercase">
            YOUR FUTURE STARTS HERE
          </p>
          <h2 className="font-display-heading mt-3 text-[clamp(2.4rem,4.5vw,4rem)] text-white">
            LET&apos;S FIND YOUR PERFECT LAND
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A0A0A0]">
            Whether you&apos;re searching for the ideal location to build your
            dream home, expand your business, or make a strategic investment, our
            team is here to guide you.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left Side: Office Contact + Interactive Grayscale-to-Color Corridor Map */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="rounded-sm border border-white/12 bg-[#111111] p-7">
              <h3 className="font-display-heading text-2xl tracking-wider text-white">
                {COMPANY_CONTACT.officeName}
              </h3>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A95F]" />
                  <div>
                    <dt className="text-xs tracking-wider text-[#A0A0A0] uppercase">
                      Office Address
                    </dt>
                    <dd className="mt-1 text-white">{COMPANY_CONTACT.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A95F]" />
                  <div>
                    <dt className="text-xs tracking-wider text-[#A0A0A0] uppercase">
                      Phone Number
                    </dt>
                    <dd className="mt-1 font-mono tabular-nums text-white">
                      {COMPANY_CONTACT.phone}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A95F]" />
                  <div>
                    <dt className="text-xs tracking-wider text-[#A0A0A0] uppercase">
                      Email Address
                    </dt>
                    <dd className="mt-1 text-white">{COMPANY_CONTACT.email}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A95F]" />
                  <div>
                    <dt className="text-xs tracking-wider text-[#A0A0A0] uppercase">
                      Business Hours
                    </dt>
                    <dd className="mt-1 text-white">{COMPANY_CONTACT.hours}</dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Interactive Grayscale-to-Color Topographic Map */}
            <div className="group relative overflow-hidden rounded-sm border border-white/12 bg-[#111111] p-5">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="tracking-[0.18em] text-[#A0A0A0] uppercase">
                  Active Land Corridors
                </span>
                <span className="text-[#D4A95F]">Click a corridor to select</span>
              </div>

              <div className="relative overflow-hidden rounded-sm border border-white/10 bg-[#080808] grayscale transition-all duration-500 group-hover:scale-[1.02] group-hover:grayscale-0">
                <svg
                  viewBox="0 0 360 240"
                  preserveAspectRatio="xMidYMid slice"
                  role="img"
                  aria-label="Interactive topographic map of LUXONN prime land corridors"
                  className="block h-56 w-full"
                >
                  <defs>
                    <radialGradient id="mapGlow" cx="50%" cy="50%" r="60%">
                      <stop offset="0%" stopColor="#1f2d22" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#090b0a" stopOpacity="1" />
                    </radialGradient>
                  </defs>
                  <rect width="360" height="240" fill="url(#mapGlow)" />
                  {/* Topographic contour lines */}
                  <path
                    d="M10 190 Q90 140 175 160 T340 120"
                    fill="none"
                    stroke="#D4A95F"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                  <path
                    d="M0 145 Q110 90 210 115 T360 75"
                    fill="none"
                    stroke="#D4A95F"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                  />
                  <path
                    d="M30 50 Q140 20 255 60 T355 40"
                    fill="none"
                    stroke="#4d7c5c"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />
                  {/* Coastline */}
                  <path
                    d="M0 225 Q120 215 190 228 T360 195 L360 240 L0 240 Z"
                    fill="#0e2a38"
                    fillOpacity="0.6"
                  />
                  {/* Corridor connecting lines */}
                  <line
                    x1="112"
                    y1="76"
                    x2="135"
                    y2="112"
                    stroke="#E7C98B"
                    strokeOpacity="0.45"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="135"
                    y1="112"
                    x2="245"
                    y2="84"
                    stroke="#E7C98B"
                    strokeOpacity="0.45"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="135"
                    y1="112"
                    x2="185"
                    y2="205"
                    stroke="#E7C98B"
                    strokeOpacity="0.45"
                    strokeDasharray="3 3"
                  />
                </svg>

                {/* Accessible clickable corridor buttons overlaid accurately */}
                {MAP_CORRIDORS.map((pin) => {
                  const isSelected =
                    formData.preferredLocation === pin.locationValue;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() =>
                        handleChange('preferredLocation', pin.locationValue)
                      }
                      style={{
                        left: `${(pin.cx / 360) * 100}%`,
                        top: `${(pin.cy / 240) * 100}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-sm border border-white/20 bg-black/85 px-2 py-1 text-[11px] font-medium text-white transition-colors hover:border-[#D4A95F] hover:text-[#E7C98B] focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected ? 'bg-[#D4A95F]' : 'bg-white/70'
                        }`}
                      />
                      <span className="whitespace-nowrap">{pin.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side: Glassmorphism Land Inquiry & Site Visit Form */}
          <div className="glass-dark rounded-sm p-7 md:p-10 lg:col-span-7">
            {/* Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-6">
              <div
                role="tablist"
                aria-label="Contact request type"
                className="inline-flex rounded-sm border border-white/15 bg-[#050505] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={formData.mode === 'inquiry'}
                  onClick={() => handleChange('mode', 'inquiry')}
                  className={`min-h-[38px] rounded-sm px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    formData.mode === 'inquiry'
                      ? 'bg-[#D4A95F] text-[#050505]'
                      : 'text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  Land Inquiry
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={formData.mode === 'visit'}
                  onClick={() => handleChange('mode', 'visit')}
                  className={`min-h-[38px] rounded-sm px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    formData.mode === 'visit'
                      ? 'bg-[#D4A95F] text-[#050505]'
                      : 'text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  Schedule a Site Visit
                </button>
              </div>

              {savedCount > 0 && (
                <span className="font-mono text-xs text-[#A0A0A0]">
                  Saved Requests: {savedCount}
                </span>
              )}
            </div>

            {submittedRecord ? (
              <div
                data-testid="inquiry-confirmation"
                className="mt-8 rounded-sm border border-[#D4A95F]/50 bg-[#1A1A1A]/75 p-7"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#D4A95F]" />
                  <div>
                    <p className="font-mono text-xs tracking-widest text-[#E7C98B] uppercase">
                      Reference {submittedRecord.referenceId}
                    </p>
                    <h3 className="font-display-heading mt-1 text-3xl text-white">
                      {submittedRecord.mode === 'visit'
                        ? 'Private Site Visit Scheduled'
                        : 'Land Inquiry Received'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D4D4D4]">
                      Thank you, {submittedRecord.fullName}. Our land advisory
                      team has logged your request for{' '}
                      <span className="text-white font-medium">
                        {submittedRecord.landType}
                      </span>{' '}
                      {submittedRecord.preferredLocation
                        ? `in ${submittedRecord.preferredLocation}`
                        : ''}
                      {submittedRecord.mode === 'visit' &&
                      submittedRecord.preferredDate
                        ? ` on ${submittedRecord.preferredDate}`
                        : ''}
                      . We will contact you via {submittedRecord.email}.
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRecord(null);
                        setFormData((prev) => ({
                          ...prev,
                          fullName: '',
                          email: '',
                          phone: '',
                          message: '',
                        }));
                      }}
                      className="mt-6 inline-flex min-h-[42px] items-center rounded-sm border border-[#D4A95F] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#E7C98B] uppercase hover:bg-[#D4A95F] hover:text-[#050505]"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* Floating Label Input: Full Name */}
                  <div>
                    <div className="relative">
                      <input
                        id="contact-fullName"
                        type="text"
                        placeholder=" "
                        value={formData.fullName}
                        onChange={(e) =>
                          handleChange('fullName', e.target.value)
                        }
                        className="peer w-full rounded-sm border border-white/20 bg-[#050505]/80 px-4 pt-6 pb-2.5 text-sm text-white transition-colors focus:border-[#D4A95F] focus:outline-none"
                      />
                      <label
                        htmlFor="contact-fullName"
                        className="pointer-events-none absolute top-4 left-4 text-xs tracking-wider text-[#A0A0A0] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-[#D4A95F] peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:text-[#E7C98B]"
                      >
                        Full Name *
                      </label>
                    </div>
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Floating Label Input: Email */}
                  <div>
                    <div className="relative">
                      <input
                        id="contact-email"
                        type="email"
                        placeholder=" "
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="peer w-full rounded-sm border border-white/20 bg-[#050505]/80 px-4 pt-6 pb-2.5 text-sm text-white transition-colors focus:border-[#D4A95F] focus:outline-none"
                      />
                      <label
                        htmlFor="contact-email"
                        className="pointer-events-none absolute top-4 left-4 text-xs tracking-wider text-[#A0A0A0] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-[#D4A95F] peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:text-[#E7C98B]"
                      >
                        Email Address *
                      </label>
                    </div>
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Floating Label Input: Phone */}
                  <div>
                    <div className="relative">
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder=" "
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className="peer w-full rounded-sm border border-white/20 bg-[#050505]/80 px-4 pt-6 pb-2.5 text-sm text-white transition-colors focus:border-[#D4A95F] focus:outline-none"
                      />
                      <label
                        htmlFor="contact-phone"
                        className="pointer-events-none absolute top-4 left-4 text-xs tracking-wider text-[#A0A0A0] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-[#D4A95F] peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:text-[#E7C98B]"
                      >
                        Phone Number *
                      </label>
                    </div>
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Select: Interested Land Type */}
                  <div>
                    <div className="relative">
                      <label
                        htmlFor="contact-landType"
                        className="absolute top-1.5 left-4 text-[11px] tracking-wider text-[#E7C98B]"
                      >
                        Interested Land Type *
                      </label>
                      <select
                        id="contact-landType"
                        value={formData.landType}
                        onChange={(e) =>
                          handleChange('landType', e.target.value)
                        }
                        className="w-full rounded-sm border border-white/20 bg-[#050505] px-4 pt-6 pb-2.5 text-sm text-white transition-colors focus:border-[#D4A95F] focus:outline-none"
                      >
                        {LAND_TYPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.landType && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.landType}
                      </p>
                    )}
                  </div>

                  {/* Floating Label Input: Preferred Location */}
                  <div className="relative">
                    <input
                      id="contact-location"
                      type="text"
                      placeholder=" "
                      value={formData.preferredLocation}
                      onChange={(e) =>
                        handleChange('preferredLocation', e.target.value)
                      }
                      className="peer w-full rounded-sm border border-white/20 bg-[#050505]/80 px-4 pt-6 pb-2.5 text-sm text-white transition-colors focus:border-[#D4A95F] focus:outline-none"
                    />
                    <label
                      htmlFor="contact-location"
                      className="pointer-events-none absolute top-4 left-4 text-xs tracking-wider text-[#A0A0A0] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-[#D4A95F] peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:text-[#E7C98B]"
                    >
                      Preferred Location
                    </label>
                  </div>

                  {/* Select: Budget Range */}
                  <div className="relative">
                    <label
                      htmlFor="contact-budget"
                      className="absolute top-1.5 left-4 text-[11px] tracking-wider text-[#E7C98B]"
                    >
                      Budget Range
                    </label>
                    <select
                      id="contact-budget"
                      value={formData.budgetRange}
                      onChange={(e) =>
                        handleChange('budgetRange', e.target.value)
                      }
                      className="w-full rounded-sm border border-white/20 bg-[#050505] px-4 pt-6 pb-2.5 text-sm text-white transition-colors focus:border-[#D4A95F] focus:outline-none"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Preferred Date when Schedule a Site Visit mode is active */}
                {formData.mode === 'visit' && (
                  <div>
                    <div className="relative">
                      <label
                        htmlFor="contact-date"
                        className="absolute top-1.5 left-4 text-[11px] tracking-wider text-[#E7C98B]"
                      >
                        Preferred Site Visit Date *
                      </label>
                      <input
                        id="contact-date"
                        type="date"
                        value={formData.preferredDate || ''}
                        onChange={(e) =>
                          handleChange('preferredDate', e.target.value)
                        }
                        className="w-full rounded-sm border border-white/20 bg-[#050505] px-4 pt-6 pb-2.5 text-sm text-white transition-colors focus:border-[#D4A95F] focus:outline-none"
                      />
                    </div>
                    {errors.preferredDate && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>
                )}

                {/* Message / Additional Requirements */}
                <div className="relative">
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder=" "
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className="peer w-full resize-none rounded-sm border border-white/20 bg-[#050505]/80 px-4 pt-7 pb-3 text-sm text-white transition-colors focus:border-[#D4A95F] focus:outline-none"
                  />
                  <label
                    htmlFor="contact-message"
                    className="pointer-events-none absolute top-4 left-4 text-xs tracking-wider text-[#A0A0A0] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-[#D4A95F] peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:text-[#E7C98B]"
                  >
                    Message / Additional Requirements
                  </label>
                </div>

                {/* Submit & Secondary Schedule CTA */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm border border-[#E7C98B]/60 bg-[#D4A95F] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#050505] uppercase shadow-[0_0_24px_rgba(212,169,95,0.3)] transition-all duration-200 hover:border-white hover:bg-[#E7C98B] focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {formData.mode === 'visit'
                        ? 'Confirm Site Visit Request'
                        : 'Send Land Inquiry'}
                    </span>
                  </button>

                  {formData.mode === 'inquiry' && (
                    <button
                      type="button"
                      onClick={() => handleChange('mode', 'visit')}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-white/25 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-[#D4A95F] hover:text-[#E7C98B] focus-visible:outline-2 focus-visible:outline-[#D4A95F]"
                    >
                      <Calendar className="h-4 w-4" />
                      <span>Schedule a Site Visit</span>
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
