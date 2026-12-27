import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  FileCheck2,
  Info,
  RotateCcw,
} from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ProvisionalBadge } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { DocumentChecklistWidget } from '../components/diagnostics/DocumentChecklistWidget';
import { DIAGNOSTIC_INVESTMENT_TIERS, DIAGNOSTIC_SECTORS } from '../data/diagnostics';

interface DiagnosticForm {
  country: string;
  lbcStatus: 'none' | 'minority' | 'over10' | 'unsure';
  sectorId: string;
  investmentTierId: string;
  presenceType: string;
  indianPartner: string;
  preferredCity: string;
  timeline: string;
}

const STEPS = [
  { id: 1, label: 'Origin & LBC Check' },
  { id: 2, label: 'Activity & Capital' },
  { id: 3, label: 'Structure & Location' },
  { id: 4, label: 'Preliminary Report' },
];

export const DiagnosticPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'documents' ? 'documents' : 'diagnostic';
  const initialCountry = searchParams.get('country') || 'Japan';

  const [viewMode, setViewMode] = useState<'diagnostic' | 'documents'>(initialTab);
  const [step, setStep] = useState<number>(1);
  const [validationError, setValidationError] = useState<string>('');

  const [form, setForm] = useState<DiagnosticForm>({
    country: initialCountry,
    lbcStatus: 'none',
    sectorId: 'it-software',
    investmentTierId: '50k-250k',
    presenceType: 'Wholly Owned Subsidiary (Private Limited)',
    indianPartner: 'No — seeking 100% foreign ownership',
    preferredCity: 'Bengaluru',
    timeline: '1–3 months',
  });

  const selectedSector =
    DIAGNOSTIC_SECTORS.find((s) => s.id === form.sectorId) || DIAGNOSTIC_SECTORS[0];
  const selectedTier =
    DIAGNOSTIC_INVESTMENT_TIERS.find((t) => t.id === form.investmentTierId) ||
    DIAGNOSTIC_INVESTMENT_TIERS[1];

  const handleNext = () => {
    setValidationError('');
    if (step === 1 && !form.country.trim()) {
      setValidationError('Please select your parent company country.');
      return;
    }
    if (step === 2 && !form.sectorId) {
      setValidationError('Please select a proposed business activity.');
      return;
    }
    setStep((prev) => Math.min(4, prev + 1));
  };

  const handleRestart = () => {
    setStep(1);
    setValidationError('');
  };

  const lbcFlagLabel =
    form.lbcStatus === 'none'
      ? 'Low Preliminary Flag'
      : form.lbcStatus === 'minority'
      ? 'Enhanced Reporting Check Suggested'
      : 'Elevated Flag — Specialist Review Required';

  return (
    <div>
      <PageHeader
        eyebrow="Stage 1 & Stage 3 Interactive Tools"
        title="India Entry Diagnostic & Document Readiness"
        description="Complete a short guided questionnaire to preview your preliminary FDI route, LBC beneficial ownership flag, recommended entity type, and indicative planning timeline."
        breadcrumb="Diagnostic"
        badge={
          <ProvisionalBadge
            label="Simulated Frontend Logic — Not Legal or FEMA Advice"
            className="bg-white/10 text-[#F3DFB8] border-[#C69A55]/45"
          />
        }
      >
        <div className="inline-flex rounded-lg border border-white/15 bg-white/5 p-1 gap-1">
          <button
            type="button"
            onClick={() => setViewMode('diagnostic')}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition ${
              viewMode === 'diagnostic'
                ? 'bg-[#C69A55] text-[#0A1B2E]'
                : 'text-white/85 hover:text-white'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            Eligibility Diagnostic
          </button>
          <button
            type="button"
            onClick={() => setViewMode('documents')}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition ${
              viewMode === 'documents'
                ? 'bg-[#C69A55] text-[#0A1B2E]'
                : 'text-white/85 hover:text-white'
            }`}
          >
            <FileCheck2 className="h-3.5 w-3.5" />
            Document Readiness Checklist
          </button>
        </div>
      </PageHeader>

      <section className="py-12 sm:py-16 bg-[#F8FAFC] min-h-[60vh]">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          {viewMode === 'documents' ? (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#102B46]">
                    Foreign Investor &amp; Process Document Checklist
                  </h2>
                  <p className="mt-1 text-sm text-[#667085]">
                    Interactive preview of Stage 3 document readiness tracking across foreign
                    parent records and Indian incorporation / FEMA deliverables.
                  </p>
                </div>
              </div>
              <DocumentChecklistWidget />
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E4E7EC] bg-white shadow-sm overflow-hidden">
              {/* Progress Stepper */}
              <div className="border-b border-[#E4E7EC] bg-[#FAFBFD] px-5 py-5 sm:px-8">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {STEPS.map((s) => {
                    const isCurrent = step === s.id;
                    const isDone = step > s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          if (s.id < step) setStep(s.id);
                        }}
                        className={`flex items-center gap-2.5 text-left transition ${
                          s.id < step ? 'cursor-pointer' : 'cursor-default'
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            isCurrent
                              ? 'bg-[#102B46] text-[#D9B67A] ring-2 ring-[#C69A55]/40'
                              : isDone
                              ? 'bg-[#027A48] text-white'
                              : 'bg-[#E4E7EC] text-[#667085]'
                          }`}
                        >
                          {isDone ? '✓' : s.id}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            isCurrent ? 'text-[#102B46]' : 'text-[#667085]'
                          }`}
                        >
                          {s.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step Content */}
              <div className="p-6 sm:p-9 space-y-6">
                {validationError && (
                  <div className="rounded-lg border border-[#FECDCA] bg-[#FEF3F2] px-4 py-3 text-xs font-medium text-[#B42318]">
                    {validationError}
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#102B46]">
                        Where is your parent company incorporated?
                      </h2>
                      <p className="mt-1.5 text-sm text-[#667085]">
                        Country of origin informs apostille requirements, DTAA highlights,
                        and beneficial ownership screening.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#102B46] mb-1.5">
                          Parent Company Country *
                        </label>
                        <select
                          value={form.country}
                          onChange={(e) => setForm({ ...form, country: e.target.value })}
                          className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                        >
                          <option>Japan</option>
                          <option>United States</option>
                          <option>Singapore</option>
                          <option>Mauritius</option>
                          <option>United Kingdom</option>
                          <option>European Union</option>
                          <option>Other Country</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#102B46] mb-1.5">
                          Approximate Entry Timeline
                        </label>
                        <select
                          value={form.timeline}
                          onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                          className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                        >
                          <option>Within 1 month (Urgent)</option>
                          <option>1–3 months</option>
                          <option>3–6 months</option>
                          <option>Exploratory / 6+ months</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#102B46] mb-2">
                        Preliminary LBC (Land-Border Country) Beneficial Ownership Check
                      </label>
                      <div className="space-y-2.5 text-sm">
                        {[
                          { id: 'none' as const, label: 'No direct or indirect beneficial owner from a land-bordering country' },
                          { id: 'minority' as const, label: 'Passive minority interest below 10% without control rights' },
                          { id: 'over10' as const, label: '≥ 10% beneficial ownership or control test may apply' },
                          { id: 'unsure' as const, label: 'Unsure — multi-layer cap table requires review' },
                        ].map((opt) => (
                          <label
                            key={opt.id}
                            className={`flex items-start gap-3 rounded-lg border p-3.5 cursor-pointer transition ${
                              form.lbcStatus === opt.id
                                ? 'border-[#C69A55] bg-[#F7F4ED]'
                                : 'border-[#E4E7EC] hover:bg-[#FAFBFD]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="lbcStatus"
                              checked={form.lbcStatus === opt.id}
                              onChange={() => setForm({ ...form, lbcStatus: opt.id })}
                              className="mt-1 accent-[#102B46]"
                            />
                            <span>{opt.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#102B46]">
                        Proposed business activity &amp; initial investment
                      </h2>
                      <p className="mt-1.5 text-sm text-[#667085]">
                        Sector selection helps illustrate whether the Automatic or
                        Government entry route generally applies.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#102B46] mb-1.5">
                        Primary Business Activity / Sector *
                      </label>
                      <select
                        value={form.sectorId}
                        onChange={(e) => setForm({ ...form, sectorId: e.target.value })}
                        className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                      >
                        {DIAGNOSTIC_SECTORS.map((sec) => (
                          <option key={sec.id} value={sec.id}>
                            {sec.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#102B46] mb-2">
                        Expected Initial Investment Amount
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {DIAGNOSTIC_INVESTMENT_TIERS.map((tier) => (
                          <label
                            key={tier.id}
                            className={`flex items-center gap-3 rounded-lg border p-3.5 cursor-pointer text-sm transition ${
                              form.investmentTierId === tier.id
                                ? 'border-[#C69A55] bg-[#F7F4ED] font-semibold text-[#102B46]'
                                : 'border-[#E4E7EC] hover:bg-[#FAFBFD]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="tier"
                              checked={form.investmentTierId === tier.id}
                              onChange={() =>
                                setForm({ ...form, investmentTierId: tier.id })
                              }
                              className="accent-[#102B46]"
                            />
                            <span>{tier.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#102B46]">
                        Preferred Indian presence &amp; city hub
                      </h2>
                      <p className="mt-1.5 text-sm text-[#667085]">
                        Indicate your planned structure, existing Indian partner status, and
                        preferred operating location.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#102B46] mb-1.5">
                          Proposed Indian Presence
                        </label>
                        <select
                          value={form.presenceType}
                          onChange={(e) =>
                            setForm({ ...form, presenceType: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                        >
                          <option>Wholly Owned Subsidiary (Private Limited)</option>
                          <option>Joint Venture (Private Limited)</option>
                          <option>Limited Liability Partnership (LLP)</option>
                          <option>Branch Office</option>
                          <option>Liaison Office</option>
                          <option>Project Office</option>
                          <option>Unsure — need recommendation</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#102B46] mb-1.5">
                          Preferred Indian Business Location
                        </label>
                        <select
                          value={form.preferredCity}
                          onChange={(e) =>
                            setForm({ ...form, preferredCity: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                        >
                          <option>Mumbai</option>
                          <option>Delhi NCR</option>
                          <option>Bengaluru</option>
                          <option>Hyderabad</option>
                          <option>Chennai</option>
                          <option>Other / Undecided</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#102B46] mb-1.5">
                        Existing Indian Partner or Resident Director Candidate?
                      </label>
                      <select
                        value={form.indianPartner}
                        onChange={(e) =>
                          setForm({ ...form, indianPartner: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                      >
                        <option>No — seeking 100% foreign ownership</option>
                        <option>Yes — have an Indian resident director candidate</option>
                        <option>Yes — forming a Joint Venture with an Indian partner</option>
                        <option>Need info on independent resident director coordination</option>
                      </select>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E783B]">
                          Preliminary Summary Report (Sample Logic)
                        </span>
                        <h2 className="mt-1 font-display text-2xl font-bold text-[#102B46]">
                          {form.country} → India ({form.preferredCity}) Entry Brief
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={handleRestart}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E7EC] px-3 py-2 text-xs font-medium text-[#475467] hover:text-[#102B46]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Start Over
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="rounded-xl border border-[#C69A55]/45 bg-[#F7F4ED] p-4">
                        <div className="text-[11px] font-semibold uppercase text-[#8A672F]">
                          Indicated Entry Route
                        </div>
                        <div className="mt-1.5 font-display text-sm font-bold text-[#102B46]">
                          {selectedSector.provisionalRoute}
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-4">
                        <div className="text-[11px] font-semibold uppercase text-[#667085]">
                          LBC Screening Flag
                        </div>
                        <div className="mt-1.5 font-display text-sm font-bold text-[#102B46]">
                          {lbcFlagLabel}
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-4">
                        <div className="text-[11px] font-semibold uppercase text-[#667085]">
                          Indicative Cost Range*
                        </div>
                        <div className="mt-1.5 font-display text-sm font-bold text-[#102B46]">
                          {selectedTier.indicativeCost}
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-4">
                        <div className="text-[11px] font-semibold uppercase text-[#667085]">
                          Estimated Timeline
                        </div>
                        <div className="mt-1.5 font-display text-sm font-bold text-[#102B46]">
                          {selectedTier.timeline}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#E4E7EC] bg-white p-5 space-y-3 text-sm">
                      <div className="font-semibold text-[#102B46]">
                        Key Observations for Your Professional Brief
                      </div>
                      <ul className="space-y-2 text-[#475467]">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#9E783B] shrink-0 mt-0.5" />
                          <span>
                            <strong>Sector Note:</strong> {selectedSector.note}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#9E783B] shrink-0 mt-0.5" />
                          <span>
                            <strong>Structure Selected:</strong> {form.presenceType}.{' '}
                            {form.indianPartner}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#9E783B] shrink-0 mt-0.5" />
                          <span>
                            <strong>Next Key Statutory Clocks:</strong> Ensure Entity
                            Master exists on RBI FIRMS before FDI remittance, allot shares
                            within 60 days of fund receipt, and file FC-GPR within 30 days
                            of allotment.
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button
                        variant="primary"
                        onClick={() => setViewMode('documents')}
                        withArrow
                      >
                        Open Document Readiness Checklist
                      </Button>
                      <Button
                        to={`/professionals?city=${encodeURIComponent(form.preferredCity)}`}
                        variant="secondary"
                      >
                        Match With Sample Professionals
                      </Button>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                {step < 4 && (
                  <div className="flex items-center justify-between pt-5 border-t border-[#E4E7EC]">
                    <Button
                      variant="secondary"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      disabled={step === 1}
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </Button>
                    <Button variant="primary" onClick={handleNext}>
                      {step === 3 ? 'Generate Preliminary Report' : 'Continue'}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}

                {/* Mandatory Disclaimer */}
                <div className="flex items-start gap-2.5 rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-xs leading-relaxed text-[#475467]">
                  <Info className="h-4 w-4 shrink-0 text-[#9E783B] mt-0.5" />
                  <span>
                    *Illustrative frontend simulation only. Cost ranges, routes, and LBC
                    flags are non-binding provisional indicators and do not constitute legal,
                    tax, or FEMA advice. Confirm final obligations with qualified Indian
                    professionals and official RBI, DPIIT, and MCA notifications.
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
