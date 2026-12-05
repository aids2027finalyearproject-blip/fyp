import React, { useState } from 'react';
import { Save, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { FacultyCadre } from './SectionIIView';
import { UserProfile } from '../../../types';

interface SectionVViewProps {
  cadre: FacultyCadre;
  currentFaculty?: UserProfile;
  onPrevious: () => void;
  onSave: () => void;
  onNext: () => void;
}

export const SectionVView: React.FC<SectionVViewProps> = ({
  cadre,
  currentFaculty,
  onPrevious,
  onSave,
  onNext,
}) => {
  // Breakdown of all sub-criteria matching s5_58a22fd3.png
  const [scores, setScores] = useState({
    // A
    a1: { claimed: 0, ro: 0, rev: 0 },
    a2: { claimed: 0, ro: 0, rev: 0 },
    a3: { claimed: 0, ro: 0, rev: 0 },
    a4: { claimed: 0, ro: 0, rev: 0 },
    a5: { claimed: 0, ro: 0, rev: 0 },
    a6: { claimed: 0, ro: 0, rev: 0 },
    // B
    b1: { claimed: 0, ro: 0, rev: 0 },
    b2: { claimed: 0, ro: 0, rev: 0 },
    b3: { claimed: 0, ro: 0, rev: 0 },
    b4: { claimed: 0, ro: 0, rev: 0 },
    b5: { claimed: 0, ro: 0, rev: 0 },
    b6: { claimed: 0, ro: 0, rev: 0 },
    b7: { claimed: 0, ro: 0, rev: 0 },
    b8: { claimed: 0, ro: 0, rev: 0 },
    b9: { claimed: 0, ro: 0, rev: 0 },
    b10: { claimed: 0, ro: 0, rev: 0 },
    // C
    c: { claimed: 0, ro: 0, rev: 0 },
    // D
    d1: { claimed: 0, ro: 0, rev: 0 },
    d2: { claimed: 0, ro: 0, rev: 0 },
    // E
    e: { claimed: 0, ro: 0, rev: 0 },
    // F
    f: { claimed: 0, ro: 0, rev: 0 },
    // G
    g: { claimed: 0, ro: 0, rev: 0 },
  });

  // Calculate Subtotals & Totals using Cadre Matrix Caps
  const maxA_limit = { P: 100, AssoP: 150, 'Sr Lec': 150, AP: 200, Lec: 200 }[cadre] ?? 150;
  const maxB_limit = { P: 200, AssoP: 150, 'Sr Lec': 150, AP: 100, Lec: 100 }[cadre] ?? 150;
  const maxC_limit = { P: 20, AssoP: 30, 'Sr Lec': 30, AP: 40, Lec: 40 }[cadre] ?? 30;
  const maxD_limit = { P: 50, AssoP: 75, 'Sr Lec': 75, AP: 100, Lec: 100 }[cadre] ?? 75;
  const maxE_limit = { P: 75, AssoP: 50, 'Sr Lec': 50, AP: 30, Lec: 30 }[cadre] ?? 50;
  const maxF_limit = { P: 45, AssoP: 35, 'Sr Lec': 35, AP: 20, Lec: 20 }[cadre] ?? 35;
  const maxG_limit = 10;

  const totalA_claimed = Math.min(
    maxA_limit,
    scores.a1.claimed + scores.a2.claimed + scores.a3.claimed + scores.a4.claimed + scores.a5.claimed + scores.a6.claimed
  );
  const totalA_ro = Math.min(
    maxA_limit,
    scores.a1.ro + scores.a2.ro + scores.a3.ro + scores.a4.ro + scores.a5.ro + scores.a6.ro
  );
  const totalA_rev = Math.min(
    maxA_limit,
    scores.a1.rev + scores.a2.rev + scores.a3.rev + scores.a4.rev + scores.a5.rev + scores.a6.rev
  );

  const totalB_claimed = Math.min(
    maxB_limit,
    scores.b1.claimed + scores.b2.claimed + scores.b3.claimed + scores.b4.claimed + scores.b5.claimed +
    scores.b6.claimed + scores.b7.claimed + scores.b8.claimed + scores.b9.claimed + scores.b10.claimed
  );
  const totalB_ro = Math.min(
    maxB_limit,
    scores.b1.ro + scores.b2.ro + scores.b3.ro + scores.b4.ro + scores.b5.ro +
    scores.b6.ro + scores.b7.ro + scores.b8.ro + scores.b9.ro + scores.b10.ro
  );
  const totalB_rev = Math.min(
    maxB_limit,
    scores.b1.rev + scores.b2.rev + scores.b3.rev + scores.b4.rev + scores.b5.rev +
    scores.b6.rev + scores.b7.rev + scores.b8.rev + scores.b9.rev + scores.b10.rev
  );

  const totalC_claimed = Math.min(maxC_limit, scores.c.claimed);
  const totalC_ro = Math.min(maxC_limit, scores.c.ro);
  const totalC_rev = Math.min(maxC_limit, scores.c.rev);

  const totalD_claimed = Math.min(maxD_limit, scores.d1.claimed + scores.d2.claimed);
  const totalD_ro = Math.min(maxD_limit, scores.d1.ro + scores.d2.ro);
  const totalD_rev = Math.min(maxD_limit, scores.d1.rev + scores.d2.rev);

  const totalE_claimed = Math.min(maxE_limit, scores.e.claimed);
  const totalE_ro = Math.min(maxE_limit, scores.e.ro);
  const totalE_rev = Math.min(maxE_limit, scores.e.rev);

  const totalF_claimed = Math.min(maxF_limit, scores.f.claimed);
  const totalF_ro = Math.min(maxF_limit, scores.f.ro);
  const totalF_rev = Math.min(maxF_limit, scores.f.rev);

  const totalG_claimed = Math.min(maxG_limit, scores.g.claimed);
  const totalG_ro = Math.min(maxG_limit, scores.g.ro);
  const totalG_rev = Math.min(maxG_limit, scores.g.rev);

  const grandClaimed = Math.min(500, Math.round(totalA_claimed + totalB_claimed + totalC_claimed + totalD_claimed + totalE_claimed + totalF_claimed + totalG_claimed));
  const grandRo = Math.min(500, Math.round(totalA_ro + totalB_ro + totalC_ro + totalD_ro + totalE_ro + totalF_ro + totalG_ro));
  const grandRev = Math.min(500, Math.round(totalA_rev + totalB_rev + totalC_rev + totalD_rev + totalE_rev + totalF_rev + totalG_rev));

  // Declarations
  const [facultySign, setFacultySign] = useState({
    place: '',
    date: '',
    nameDesig: (currentFaculty?.name ? `${currentFaculty.name}, ${currentFaculty.title}` : ''),
  });

  const [roSign, setRoSign] = useState({
    remarks: '',
    place: '',
    date: '',
    nameDesig: '',
  });

  const [hoiSign, setHoiSign] = useState({
    remarks: '',
    place: '',
    date: '',
    nameDesig: '',
  });

  const [revSign, setRevSign] = useState({
    remarks: '',
    areasOfImprovement: '',
    place: '',
    date: '',
    name: '',
  });

  return (
    <div className="space-y-6 text-slate-800">
      <SectionHeader title="Section V – Summary of Scores Attained in Various Criteria" />

      {/* Main Consolidated Table matching s5_58a22fd3.png */}
      <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
        <table className="w-full text-xs text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
              <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
              <th className="p-2.5 border-r border-blue-200">Criteria</th>
              <th className="p-2.5 border-r border-blue-200 w-44">
                Max Marks as per the Designation of Faculty
              </th>
              <th className="p-2.5 border-r border-blue-200 w-32">Marks Claimed by Faculty</th>
              <th className="p-2.5 border-r border-blue-200 w-36">
                Marks awarded by Reporting Officer
              </th>
              <th className="p-2.5 w-36">
                Marks Awarded by Reviewing Officer
              </th>
            </tr>
          </thead>
          <tbody>
            {/* Criteria A */}
            <tr className="border-b border-blue-200 bg-blue-50/30 font-bold text-blue-950">
              <td className="p-2.5 text-center border-r border-blue-200">A</td>
              <td className="p-2.5 border-r border-blue-200">
                Teaching, Learning, Feedback, Evaluation & Assessment
              </td>
              <td className="p-2.5 text-center border-r border-blue-200 font-black text-blue-900">
                100/150/200
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalA_claimed.toFixed(1)}
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalA_ro.toFixed(1)}
              </td>
              <td className="p-2 text-center font-black text-blue-900">
                {totalA_rev.toFixed(1)}
              </td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">A1 – Teaching Process</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">40/60/80</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.a1.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.a1.ro}</td>
              <td className="p-1 text-center">{scores.a1.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">A2 – Students' Feedback</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">10/15/20</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.a2.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.a2.ro}</td>
              <td className="p-1 text-center">{scores.a2.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">A3 – Allied T-L-E Activities</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">12/15/18</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.a3.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.a3.ro}</td>
              <td className="p-1 text-center">{scores.a3.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">A4 – Diploma/ UG/ PG/ Mini projects Guided</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">10/15/20</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.a4.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.a4.ro}</td>
              <td className="p-1 text-center">{scores.a4.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">A5 – Outcome Based Education</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">18/30/42</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.a5.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.a5.ro}</td>
              <td className="p-1 text-center">{scores.a5.rev}</td>
            </tr>
            <tr className="border-b border-blue-200 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">A6 – University/ End Semester Result Analysis</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">10/15/20</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.a6.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.a6.ro}</td>
              <td className="p-1 text-center">{scores.a6.rev}</td>
            </tr>

            {/* Criteria B */}
            <tr className="border-b border-blue-200 bg-blue-50/30 font-bold text-blue-950">
              <td className="p-2.5 text-center border-r border-blue-200">B</td>
              <td className="p-2.5 border-r border-blue-200">
                Research, Innovation, collaboration and Industry Connect
              </td>
              <td className="p-2.5 text-center border-r border-blue-200 font-black text-blue-900">
                200/150/100
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalB_claimed.toFixed(1)}
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalB_ro.toFixed(1)}
              </td>
              <td className="p-2 text-center font-black text-blue-900">
                {totalB_rev.toFixed(1)}
              </td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">B1 – Publications</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">50/40/30</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.b1.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.b1.ro}</td>
              <td className="p-1 text-center">{scores.b1.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">B2 – Indian Patents</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">20/15/10</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.b2.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.b2.ro}</td>
              <td className="p-1 text-center">{scores.b2.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">B3 – MOU with Industries/ Institutes/ Org.</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">20/15/10</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.b3.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.b3.ro}</td>
              <td className="p-1 text-center">{scores.b3.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">B4 – Facilities created from Research/ Industrial Fund/ Institute Funds</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">20/15/10</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.b4.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.b4.ro}</td>
              <td className="p-1 text-center">{scores.b4.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">B5 – Consultancy</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">30/20/10</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.b5.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.b5.ro}</td>
              <td className="p-1 text-center">{scores.b5.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">B6 – Sponsored Research Projects</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">20/15/10</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.b6.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.b6.ro}</td>
              <td className="p-1 text-center">{scores.b6.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">B7 – Ph D Guided</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">20/15/10</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.b7.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.b7.ro}</td>
              <td className="p-1 text-center">{scores.b7.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">B8 – Journal, Conference Reviewer</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">20/15/10</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.b8.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.b8.ro}</td>
              <td className="p-1 text-center">{scores.b8.rev}</td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">B9 – Technology Transfer</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">20/15/10</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.b9.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.b9.ro}</td>
              <td className="p-1 text-center">{scores.b9.rev}</td>
            </tr>
            <tr className="border-b border-blue-200 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">B10 – Registered Copyrights</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">20/15/10</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.b10.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.b10.ro}</td>
              <td className="p-1 text-center">{scores.b10.rev}</td>
            </tr>

            {/* Criteria C */}
            <tr className="border-b border-blue-200 bg-blue-50/30 font-bold text-blue-950">
              <td className="p-2.5 text-center border-r border-blue-200">C</td>
              <td className="p-2.5 border-r border-blue-200">Career/ Professional Development</td>
              <td className="p-2.5 text-center border-r border-blue-200 font-black text-blue-900">
                20/30/40
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalC_claimed.toFixed(1)}
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalC_ro.toFixed(1)}
              </td>
              <td className="p-2 text-center font-black text-blue-900">
                {totalC_rev.toFixed(1)}
              </td>
            </tr>

            {/* Criteria D */}
            <tr className="border-b border-blue-200 bg-blue-50/30 font-bold text-blue-950">
              <td className="p-2.5 text-center border-r border-blue-200">D</td>
              <td className="p-2.5 border-r border-blue-200">Domain Specific Activities</td>
              <td className="p-2.5 text-center border-r border-blue-200 font-black text-blue-900">
                50/75/100
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalD_claimed.toFixed(1)}
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalD_ro.toFixed(1)}
              </td>
              <td className="p-2 text-center font-black text-blue-900">
                {totalD_rev.toFixed(1)}
              </td>
            </tr>
            <tr className="border-b border-blue-100 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">D1 – Department/ Programme Specific Activities</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">40/60/80</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.d1.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.d1.ro}</td>
              <td className="p-1 text-center">{scores.d1.rev}</td>
            </tr>
            <tr className="border-b border-blue-200 text-slate-700">
              <td></td>
              <td className="p-1.5 pl-6 border-r border-blue-200">D2 – Faculty Guardian Scheme Evaluation</td>
              <td className="p-1.5 text-center border-r border-blue-200 text-slate-500">10/15/20</td>
              <td className="p-1 text-center border-r border-blue-200 font-semibold">{scores.d2.claimed}</td>
              <td className="p-1 text-center border-r border-blue-200">{scores.d2.ro}</td>
              <td className="p-1 text-center">{scores.d2.rev}</td>
            </tr>

            {/* Criteria E */}
            <tr className="border-b border-blue-200 bg-blue-50/30 font-bold text-blue-950">
              <td className="p-2.5 text-center border-r border-blue-200">E</td>
              <td className="p-2.5 border-r border-blue-200">
                Administrative/ Executive Responsibilities at Campus Level
              </td>
              <td className="p-2.5 text-center border-r border-blue-200 font-black text-blue-900">
                75/50/30
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalE_claimed.toFixed(1)}
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalE_ro.toFixed(1)}
              </td>
              <td className="p-2 text-center font-black text-blue-900">
                {totalE_rev.toFixed(1)}
              </td>
            </tr>

            {/* Criteria F */}
            <tr className="border-b border-blue-200 bg-blue-50/30 font-bold text-blue-950">
              <td className="p-2.5 text-center border-r border-blue-200">F</td>
              <td className="p-2.5 border-r border-blue-200">Extension & Outreach Activities</td>
              <td className="p-2.5 text-center border-r border-blue-200 font-black text-blue-900">
                45/35/20
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalF_claimed.toFixed(1)}
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalF_ro.toFixed(1)}
              </td>
              <td className="p-2 text-center font-black text-blue-900">
                {totalF_rev.toFixed(1)}
              </td>
            </tr>

            {/* Criteria G */}
            <tr className="border-b border-blue-200 bg-blue-50/30 font-bold text-blue-950">
              <td className="p-2.5 text-center border-r border-blue-200">G</td>
              <td className="p-2.5 border-r border-blue-200">Personal Attributes</td>
              <td className="p-2.5 text-center border-r border-blue-200 font-black text-blue-900">
                10/10/10
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalG_claimed.toFixed(1)}
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-black text-blue-900">
                {totalG_ro.toFixed(1)}
              </td>
              <td className="p-2 text-center font-black text-blue-900">
                {totalG_rev.toFixed(1)}
              </td>
            </tr>

            {/* Total Row */}
            <tr className="bg-blue-100 font-black text-blue-950 border-t-2 border-blue-300">
              <td colSpan={2} className="p-3 text-center border-r border-blue-300 uppercase tracking-wide">
                Total
              </td>
              <td className="p-3 text-center border-r border-blue-300 text-sm">
                500/500/500
              </td>
              <td className="p-3 text-center border-r border-blue-300 text-sm text-blue-900">
                {grandClaimed}
              </td>
              <td className="p-3 text-center border-r border-blue-300 text-sm text-blue-900">
                {grandRo}
              </td>
              <td className="p-3 text-center text-sm text-blue-900">
                {grandRev}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Faculty Submission Sign-off */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">Place-</span>
            <input
              type="text"
              value={facultySign.place}
              onChange={(e) => setFacultySign({ ...facultySign, place: e.target.value })}
              className="px-2.5 py-1 bg-white border border-blue-200 rounded text-xs w-36"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">Date-</span>
            <input
              type="date"
              value={facultySign.date}
              onChange={(e) => setFacultySign({ ...facultySign, date: e.target.value })}
              className="px-2.5 py-1 bg-white border border-blue-200 rounded text-xs"
            />
          </div>
          <div className="flex items-center gap-2 flex-1 min-w-[280px]">
            <span className="font-semibold text-slate-700 whitespace-nowrap">Name and Designation of Faculty</span>
            <input
              type="text"
              value={facultySign.nameDesig}
              onChange={(e) => setFacultySign({ ...facultySign, nameDesig: e.target.value })}
              className="w-full px-2.5 py-1 bg-white border border-blue-200 rounded text-xs font-bold text-blue-900"
            />
          </div>
        </div>
      </div>

      {/* Declaration II: Reporting Officer */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-3">
        <div className="flex items-start gap-3">
          <span className="w-7 h-7 rounded-md bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0">
            II
          </span>
          <p className="text-xs font-semibold text-blue-950 pt-1 leading-relaxed">
            I hereby declare that I have satisfied myself with the correctness of the Marks claimed by the Faculty and corrected them, wherever required.
          </p>
        </div>

        <div className="space-y-1.5 pl-10">
          <label className="block text-xs font-bold text-blue-900">
            Remarks by Reporting Officer
          </label>
          <textarea
            rows={3}
            value={roSign.remarks}
            onChange={(e) => setRoSign({ ...roSign, remarks: e.target.value })}
            className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">Place</span>
              <input
                type="text"
                value={roSign.place}
                onChange={(e) => setRoSign({ ...roSign, place: e.target.value })}
                className="px-2.5 py-1 bg-white border border-blue-200 rounded text-xs w-36"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">Date</span>
              <input
                type="date"
                value={roSign.date}
                onChange={(e) => setRoSign({ ...roSign, date: e.target.value })}
                className="px-2.5 py-1 bg-white border border-blue-200 rounded text-xs"
              />
            </div>
            <div className="flex items-center gap-2 flex-1 min-w-[280px]">
              <span className="font-semibold text-slate-700 whitespace-nowrap">Name and Designation Reporting Officer & HoD</span>
              <input
                type="text"
                value={roSign.nameDesig}
                onChange={(e) => setRoSign({ ...roSign, nameDesig: e.target.value })}
                className="w-full px-2.5 py-1 bg-white border border-blue-200 rounded text-xs font-bold text-blue-950"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Declaration III: Head of Institute */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-3">
        <div className="flex items-start gap-3">
          <span className="w-7 h-7 rounded-md bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0">
            III
          </span>
          <h4 className="text-xs font-bold text-blue-900 pt-1">
            Remarks by Head of Institute
          </h4>
        </div>

        <div className="space-y-1.5 pl-10">
          <textarea
            rows={3}
            value={hoiSign.remarks}
            onChange={(e) => setHoiSign({ ...hoiSign, remarks: e.target.value })}
            className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">Place</span>
              <input
                type="text"
                value={hoiSign.place}
                onChange={(e) => setHoiSign({ ...hoiSign, place: e.target.value })}
                className="px-2.5 py-1 bg-white border border-blue-200 rounded text-xs w-36"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">Date</span>
              <input
                type="date"
                value={hoiSign.date}
                onChange={(e) => setHoiSign({ ...hoiSign, date: e.target.value })}
                className="px-2.5 py-1 bg-white border border-blue-200 rounded text-xs"
              />
            </div>
            <div className="flex items-center gap-2 flex-1 min-w-[280px]">
              <span className="font-semibold text-slate-700 whitespace-nowrap">Name & Designation</span>
              <input
                type="text"
                value={hoiSign.nameDesig}
                onChange={(e) => setHoiSign({ ...hoiSign, nameDesig: e.target.value })}
                className="w-full px-2.5 py-1 bg-white border border-blue-200 rounded text-xs font-bold text-blue-950"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Declaration IV: Reviewing Officer */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-3">
        <div className="flex items-start gap-3">
          <span className="w-7 h-7 rounded-md bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0">
            IV
          </span>
          <p className="text-xs font-semibold text-blue-950 pt-1 leading-relaxed">
            I hereby declared that I have satisfied myself with the correctness of the Marks claimed by the Faculty as well as the assessment done by the Reporting Officer and corrected them, wherever required.
          </p>
        </div>

        <div className="space-y-3 pl-10">
          <div className="space-y-1">
            <label className="block text-xs font-bold text-blue-900">
              Remarks by Reviewing Officer
            </label>
            <textarea
              rows={3}
              value={revSign.remarks}
              onChange={(e) => setRevSign({ ...revSign, remarks: e.target.value })}
              className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-blue-900">
              Areas Necessitating Improvements (if any)
            </label>
            <textarea
              rows={3}
              value={revSign.areasOfImprovement}
              onChange={(e) => setRevSign({ ...revSign, areasOfImprovement: e.target.value })}
              className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">Place</span>
              <input
                type="text"
                value={revSign.place}
                onChange={(e) => setRevSign({ ...revSign, place: e.target.value })}
                className="px-2.5 py-1 bg-white border border-blue-200 rounded text-xs w-36"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">Date</span>
              <input
                type="date"
                value={revSign.date}
                onChange={(e) => setRevSign({ ...revSign, date: e.target.value })}
                className="px-2.5 py-1 bg-white border border-blue-200 rounded text-xs"
              />
            </div>
            <div className="flex items-center gap-2 flex-1 min-w-[280px]">
              <span className="font-semibold text-slate-700 whitespace-nowrap">Name of Reviewing Officer</span>
              <input
                type="text"
                value={revSign.name}
                onChange={(e) => setRevSign({ ...revSign, name: e.target.value })}
                className="w-full px-2.5 py-1 bg-white border border-blue-200 rounded text-xs font-bold text-blue-950"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={onSave}
          className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
        >
          <Save className="w-3.5 h-3.5 text-blue-700" />
          <span>Save Draft</span>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrevious}
            className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={onNext}
            className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
