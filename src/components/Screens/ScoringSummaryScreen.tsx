import React from 'react';
import { Award, ChevronRight, CheckCircle2, TrendingUp, Info, HelpCircle, ShieldCheck, Scale, FileSpreadsheet, AlertCircle } from 'lucide-react';
import { ScoringCriterion } from '../../types';

interface ScoringSummaryScreenProps {
  scoringCriteria: ScoringCriterion[];
  onNavigate: (screenId: string) => void;
}

export const ScoringSummaryScreen: React.FC<ScoringSummaryScreenProps> = ({
  scoringCriteria,
  onNavigate,
}) => {
  const totalMax = scoringCriteria.reduce((acc, c) => acc + c.max, 0);
  const totalClaimed = scoringCriteria.reduce((acc, c) => acc + c.claimed, 0);
  const totalRo = scoringCriteria.reduce((acc, c) => acc + c.ro, 0);
  const totalRev = scoringCriteria.reduce((acc, c) => acc + c.rev, 0);

  const roPercentage = ((totalRo / totalMax) * 100).toFixed(1);
  const revPercentage = ((totalRev / totalMax) * 100).toFixed(1);
  const claimedPercentage = ((totalClaimed / totalMax) * 100).toFixed(1);

  // Variance between Self-Claimed and Reviewing Officer final approval
  const markVariance = totalClaimed - totalRev;
  const variancePercentage = ((markVariance / totalClaimed) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* 1. PURPOSE & USAGE EXPLANATION BANNER (Addresses user question #12) */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-5 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold text-blue-200">
            <Info className="w-3.5 h-3.5 text-blue-300" />
            <span>Statutory Purpose & AICTE / UGC PBAS Function</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            Consolidated Scoring Summary & 3-Tier Audit
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-4xl leading-relaxed">
            This module consolidates the candidate&apos;s scores across all 7 evaluation dimensions (A through G). It acts as the final statutory audit matrix required by SPPU and AICTE, comparing <strong>Self-Appraisal Claimed Marks</strong> against <strong>Reporting Officer (HoD) Verified Marks</strong> and <strong>Reviewing Officer (Dean/Principal) Approved Marks</strong>. This verified total determines annual increments, CAS promotions, and performance awards.
          </p>
        </div>
      </div>

      {/* 2. THREE KEY PURPOSE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-blue-200 p-4 shadow-2xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center">
            <Scale className="w-4 h-4" />
          </div>
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">1. Objective Variance Audit</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Detects discrepancies between claimed claims and documented evidence. Variance of less than 5% demonstrates high assessment integrity and substantiated documentation.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-emerald-200 p-4 shadow-2xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <Award className="w-4 h-4" />
          </div>
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">2. CAS Promotion Eligibility</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Mandatory criteria under Career Advancement Scheme (CAS). Minimum threshold of 80% (Grade A) is required for accelerated promotion from Assistant Professor to Associate Professor.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-amber-200 p-4 shadow-2xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
            <FileSpreadsheet className="w-4 h-4" />
          </div>
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">3. NBA / NAAC Accreditation Proof</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Acts as the official institutional audit document for Criterion 5 (Faculty Information & Contributions), ensuring measurable attainment across academic, research, and governance domains.
          </p>
        </div>
      </div>

      {/* 3. MAIN SCORING MATRIX */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-emerald-100 text-emerald-800 rounded-lg">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Official AICTE Consensus Scorecard (Total: 500 Marks)
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Department of Artificial Intelligence & Data Science • Academic Year 2024–25
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">
              Statutory CAS Standing:
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 font-extrabold rounded-full text-xs border border-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>Grade A • Eligible for CAS Promotion</span>
            </span>
          </div>
        </div>

        {/* Scoring Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px] font-bold">
                <th className="py-3 px-4">Evaluation Dimension</th>
                <th className="py-3 px-4 text-center">Max Marks</th>
                <th className="py-3 px-4 text-center">Faculty Claimed</th>
                <th className="py-3 px-4 text-center">Reporting Officer (HoD)</th>
                <th className="py-3 px-4 text-center">Reviewing Officer (Final)</th>
                <th className="py-3 px-4 text-center">Attainment %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {scoringCriteria.map((row) => {
                const attain = ((row.rev / row.max) * 100).toFixed(0);
                return (
                  <tr key={row.code} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      <span className="inline-block w-5 font-bold text-blue-900">{row.code}.</span> {row.name}
                    </td>
                    <td className="py-3 px-4 text-center text-slate-600 font-medium">
                      {row.max}
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-blue-700">
                      {row.claimed}
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-indigo-700">
                      {row.ro}
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">
                      {row.rev}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-xs font-bold text-slate-700">{attain}%</span>
                        <div className="w-14 bg-slate-100 h-1.5 rounded-full overflow-hidden hidden sm:block">
                          <div
                            className={`h-full rounded-full ${
                              Number(attain) >= 80 ? 'bg-emerald-500' : Number(attain) >= 65 ? 'bg-blue-500' : 'bg-amber-500'
                            }`}
                            style={{ width: `${Math.min(100, Number(attain))}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-blue-50/70 font-bold border-t-2 border-slate-300 text-slate-900 text-xs">
                <td className="py-3.5 px-4 font-black">Consolidated Total (Out of {totalMax})</td>
                <td className="py-3.5 px-4 text-center font-black">{totalMax}</td>
                <td className="py-3.5 px-4 text-center text-blue-800 font-black">
                  {totalClaimed} <span className="text-[10px] text-slate-500 font-normal">({claimedPercentage}%)</span>
                </td>
                <td className="py-3.5 px-4 text-center text-indigo-800 font-black">
                  {totalRo} <span className="text-[10px] text-slate-500 font-normal">({roPercentage}%)</span>
                </td>
                <td className="py-3.5 px-4 text-center text-emerald-800 font-black">
                  {totalRev} <span className="text-[10px] text-slate-500 font-normal">({revPercentage}%)</span>
                </td>
                <td className="py-3.5 px-4 text-center text-emerald-800 font-black">
                  {revPercentage}%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* 4. AUDIT & VARIANCE INTEGRITY METRICS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-200">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-[11px] text-slate-500 block">Claimed vs Approved Variance:</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-sm font-bold text-slate-800">-{markVariance} Marks</span>
              <span className="text-[11px] text-emerald-600 font-bold">({variancePercentage}% deviation)</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">Variance &lt; 5% indicates rigorous evidentiary backing.</p>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-[11px] text-slate-500 block">Reporting Officer Attainment:</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-sm font-bold text-indigo-700">{totalRo} / {totalMax}</span>
              <span className="text-[11px] text-slate-600 font-semibold">({roPercentage}%)</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">Verified by HoD (AI & DS)</p>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-[11px] text-slate-500 block">Reviewing Officer Attainment:</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-sm font-bold text-emerald-700">{totalRev} / {totalMax}</span>
              <span className="text-[11px] text-slate-600 font-semibold">({revPercentage}%)</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">Confirmed by Dean Academics & Principal</p>
          </div>
        </div>

        {/* Aggregate Score Card Footer */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-xs text-slate-500">
                Final Approved Percentage:
              </span>
              <p className="text-lg font-extrabold text-slate-900">
                {revPercentage}%
              </p>
            </div>
            <div className="h-8 w-px bg-slate-300" />
            <div>
              <span className="text-xs text-slate-500">
                Institutional Recommendation:
              </span>
              <p className="text-lg font-extrabold text-emerald-700 flex items-center gap-1.5">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <span>Grade A (Excellent)</span>
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('8')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow transition flex items-center gap-1.5 cursor-pointer"
          >
            <span>Proceed to Approval Workflow</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 5. AICTE / UGC CAS GRADING REFERENCE GUIDE */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-blue-600" />
          Official UGC / AICTE PBAS Grade Reference Chart
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-lg border border-emerald-300 bg-emerald-50/50 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-emerald-900">Grade A (≥ 80%)</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-200 text-emerald-900 font-bold">≥ 400 M</span>
            </div>
            <p className="text-[11px] text-emerald-800">
              Excellent. Eligible for CAS accelerated promotion, special increments, and research grant incentives.
            </p>
          </div>

          <div className="p-3 rounded-lg border border-blue-300 bg-blue-50/50 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-blue-900">Grade B (65% – 79%)</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-200 text-blue-900 font-bold">325–399 M</span>
            </div>
            <p className="text-[11px] text-blue-800">
              Good / Satisfactory. Regular annual increment sanctioned. Eligible for standard CAS promotion on due date.
            </p>
          </div>

          <div className="p-3 rounded-lg border border-amber-300 bg-amber-50/50 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-amber-900">Grade C (50% – 64%)</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-200 text-amber-900 font-bold">250–324 M</span>
            </div>
            <p className="text-[11px] text-amber-800">
              Average. Conditional increment with counsel from HoD. Mandatory FDP or pedagogical improvement required.
            </p>
          </div>

          <div className="p-3 rounded-lg border border-rose-300 bg-rose-50/50 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-rose-900">Grade D (&lt; 50%)</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-200 text-rose-900 font-bold">&lt; 250 M</span>
            </div>
            <p className="text-[11px] text-rose-800">
              Below Average / Unsatisfactory. Increment withheld. Faculty placed on structured improvement action plan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
