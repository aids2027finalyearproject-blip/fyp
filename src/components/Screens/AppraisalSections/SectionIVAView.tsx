import React, { useState } from 'react';
import { Plus, Trash2, Save, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { FacultyCadre } from './SectionIIView';

interface SectionIVAViewProps {
  tableId: string;
  cadre: FacultyCadre;
  onPrevious: () => void;
  onSave: () => void;
  onNext: () => void;
}

export const SectionIVAView: React.FC<SectionIVAViewProps> = ({
  tableId,
  cadre,
  onPrevious,
  onSave,
  onNext,
}) => {
  // Max Marks Config for Section A tables based on cadre
  const maxMarksA = {
    P: { A: 100, A1: 40, A2: 10, A3: 12, A4: 10, A5: 18, A6: 10 },
    AssoP: { A: 150, A1: 60, A2: 15, A3: 15, A4: 15, A5: 30, A6: 15 },
    'Sr Lec': { A: 150, A1: 60, A2: 15, A3: 15, A4: 15, A5: 30, A6: 15 },
    AP: { A: 200, A1: 80, A2: 20, A3: 18, A4: 20, A5: 42, A6: 20 },
    Lec: { A: 200, A1: 80, A2: 20, A3: 18, A4: 20, A5: 42, A6: 20 },
  }[cadre] || { A: 150, A1: 60, A2: 15, A3: 15, A4: 15, A5: 30, A6: 15 };

  // Common Remarks State - clean without dummy notes
  const [remarks, setRemarks] = useState<Record<string, { ro: string; roName: string; rev: string; revName: string }>>({
    a1: { ro: '', roName: '', rev: '', revName: '' },
    a2: { ro: '', roName: '', rev: '', revName: '' },
    a3: { ro: '', roName: '', rev: '', revName: '' },
    a4: { ro: '', roName: '', rev: '', revName: '' },
    a5: { ro: '', roName: '', rev: '', revName: '' },
    a6: { ro: '', roName: '', rev: '', revName: '' },
  });

  const updateRemark = (key: string, field: 'ro' | 'roName' | 'rev' | 'revName', val: string) => {
    setRemarks((prev) => ({
      ...prev,
      [key]: { ...prev[key], [field]: val },
    }));
  };

  // ----------------------------------------------------
  // TABLE A1 STATE - clean initial state
  // ----------------------------------------------------
  const [rowsA1, setRowsA1] = useState([
    { id: '1', sem: 'Sem I of 1st AY', srNo: 1, classVal: '', course: '', type: 'Th', sched: 0, cond: 0, claimed: 0, ro: 0, rev: 0 },
  ]);

  const addRowA1 = () => {
    setRowsA1((prev) => [
      ...prev,
      { id: Date.now().toString(), sem: 'Sem I of 1st AY', srNo: prev.length + 1, classVal: '', course: '', type: 'Th', sched: 0, cond: 0, claimed: 0, ro: 0, rev: 0 },
    ]);
  };

  const avgH_A1 = rowsA1.length > 0
    ? (rowsA1.reduce((sum, r) => sum + (Number(r.claimed) || 0), 0) / rowsA1.length).toFixed(2)
    : '0';

  // ----------------------------------------------------
  // TABLE A2 STATE - clean initial state
  // ----------------------------------------------------
  const [rowsA2, setRowsA2] = useState([
    { id: '1', srNo: 1, courseSr: 1, classVal: '', course: '', type: 'Th', mse: 0, ese: 0, claimed: 0, ro: 0, rev: 0 },
  ]);

  const addRowA2 = () => {
    setRowsA2((prev) => [
      ...prev,
      { id: Date.now().toString(), srNo: prev.length + 1, courseSr: prev.length + 1, classVal: '', course: '', type: 'Th', mse: 0, ese: 0, claimed: 0, ro: 0, rev: 0 },
    ]);
  };

  const avgI_A2 = rowsA2.length > 0
    ? (rowsA2.reduce((sum, r) => sum + (Number(r.claimed) || 0), 0) / rowsA2.length).toFixed(2)
    : '0';

  // ----------------------------------------------------
  // TABLE A3 STATE - 6 standard statutory activities, clean marks
  // ----------------------------------------------------
  const [rowsA3, setRowsA3] = useState([
    { id: '1', srNo: 1, activity: 'Innovation in Teaching-Learning', conducted: 'No', claimed: 0, ro: 0, rev: 0 },
    { id: '2', srNo: 2, activity: 'Lesson Plan (as per Campus format*), Curriculum Development & Enhancement', conducted: 'No', claimed: 0, ro: 0, rev: 0 },
    { id: '3', srNo: 3, activity: 'Efforts Taken for Weak and bright students', conducted: 'No', claimed: 0, ro: 0, rev: 0 },
    { id: '4', srNo: 4, activity: 'Content beyond Syllabus', conducted: 'No', claimed: 0, ro: 0, rev: 0 },
    { id: '5', srNo: 5, activity: 'Project Based/ Student Centric Learning Activities', conducted: 'No', claimed: 0, ro: 0, rev: 0 },
    { id: '6', srNo: 6, activity: "Involvement in Students' Development Activities", conducted: 'No', claimed: 0, ro: 0, rev: 0 },
  ]);

  // Cadre-based marking for Table A3:
  // P (Professor): 2 marks max per activity (options: 0, 0.5, 1, 1.5, 2)
  // AssoP / Sr Lec: 2.5 marks max per activity (options: 0, 0.5, 1, 1.5, 2, 2.5)
  // AP / Lec: 3 marks max per activity (options: 0, 0.5, 1, 1.5, 2, 2.5, 3)
  const maxMarkPerActivityA3 = React.useMemo(() => {
    if (cadre === 'P') return 2;
    if (cadre === 'AssoP' || cadre === 'Sr Lec') return 2.5;
    if (cadre === 'AP' || cadre === 'Lec') return 3;
    const c = String(cadre || '').toUpperCase();
    if (c === 'P' || (c.includes('PROFESSOR') && !c.includes('ASSO') && !c.includes('ASSISTANT'))) {
      return 2;
    }
    if (c === 'ASSOP' || c.includes('SR') || c.includes('ASSOCIATE')) {
      return 2.5;
    }
    return 3;
  }, [cadre]);

  const a3MarkOptions = React.useMemo(() => {
    const opts: number[] = [];
    for (let i = 0; i <= maxMarkPerActivityA3 + 0.001; i += 0.5) {
      opts.push(Math.round(i * 10) / 10);
    }
    return opts;
  }, [maxMarkPerActivityA3]);

  React.useEffect(() => {
    setRowsA3((prev) =>
      prev.map((r) => ({
        ...r,
        claimed: Math.min(r.claimed, maxMarkPerActivityA3),
        ro: Math.min(r.ro, maxMarkPerActivityA3),
        rev: Math.min(r.rev, maxMarkPerActivityA3),
      }))
    );
  }, [maxMarkPerActivityA3]);

  const totalD_A3 = Math.min(maxMarkPerActivityA3 * 6, rowsA3.reduce((s, r) => s + (Number(r.claimed) || 0), 0));

  // ----------------------------------------------------
  // TABLE A4 STATE
  // ----------------------------------------------------
  // Cadre-based marks for Table A4:
  // P (Professor): Completed: 5, Ongoing: 2.5 (Max: 10)
  // Asso P / Sr Lec: Completed: 7.5, Ongoing: 4.0 (Max: 15)
  // AP / Lec: Completed: 10, Ongoing: 5.0 (Max: 20)
  const a4CadreMarks = React.useMemo(() => {
    if (cadre === 'P') return { completed: 5, ongoing: 2.5 };
    if (cadre === 'AssoP' || cadre === 'Sr Lec') return { completed: 7.5, ongoing: 4.0 };
    return { completed: 10, ongoing: 5.0 };
  }, [cadre]);

  // Maximum mark per project assessable by Reporting Officer & Reviewing Officer based on faculty designation/cadre:
  // - Professor (P): 0 to 5 (interval 0.5)
  // - Associate Professor / Senior Lecturer (AssoP / Sr Lec): 0 to 7.5 (interval 0.5)
  // - Assistant Professor / Lecturer (AP / Lec): 0 to 10 (interval 0.5)
  const a4OfficerMaxMark = React.useMemo(() => {
    if (cadre === 'P') return 5;
    if (cadre === 'AssoP' || cadre === 'Sr Lec') return 7.5;
    return 10;
  }, [cadre]);

  const a4OfficerMarkOptions = React.useMemo(() => {
    const opts: number[] = [];
    for (let i = 0; i <= a4OfficerMaxMark + 0.001; i += 0.5) {
      opts.push(Math.round(i * 10) / 10);
    }
    return opts;
  }, [a4OfficerMaxMark]);

  const [rowsA4, setRowsA4] = useState<Array<{
    id: string;
    srNo: number;
    level: string;
    title: string;
    numStudents: number;
    completed: 'Completed' | 'Ongoing';
    addlSupervisors: string;
    claimed: number;
    ro: number;
    rev: number;
  }>>([
    {
      id: '1',
      srNo: 1,
      level: 'UG',
      title: 'Automated Real-time Crop Disease Classification System',
      numStudents: 4,
      completed: 'Completed',
      addlSupervisors: 'None',
      claimed: cadre === 'P' ? 5 : cadre === 'AssoP' || cadre === 'Sr Lec' ? 7.5 : 10,
      ro: cadre === 'P' ? 5 : cadre === 'AssoP' || cadre === 'Sr Lec' ? 7.5 : 10,
      rev: cadre === 'P' ? 5 : cadre === 'AssoP' || cadre === 'Sr Lec' ? 7.5 : 10,
    },
    {
      id: '2',
      srNo: 2,
      level: 'UG',
      title: 'IoT Enabled Microgrid Monitoring and Predictive Maintenance',
      numStudents: 4,
      completed: 'Ongoing',
      addlSupervisors: 'None',
      claimed: cadre === 'P' ? 2.5 : cadre === 'AssoP' || cadre === 'Sr Lec' ? 4.0 : 5.0,
      ro: cadre === 'P' ? 2.5 : cadre === 'AssoP' || cadre === 'Sr Lec' ? 4.0 : 5.0,
      rev: cadre === 'P' ? 2.5 : cadre === 'AssoP' || cadre === 'Sr Lec' ? 4.0 : 5.0,
    },
  ]);

  // Adapt claimed marks and officer marks dynamically when cadre changes
  React.useEffect(() => {
    setRowsA4((prev) =>
      prev.map((r) => {
        const isCompleted = r.completed === 'Completed';
        const isOngoing = r.completed === 'Ongoing';
        let newClaimed = r.claimed;
        if (isCompleted && r.claimed > 0) newClaimed = a4CadreMarks.completed;
        else if (isOngoing && r.claimed > 0) newClaimed = a4CadreMarks.ongoing;
        return {
          ...r,
          claimed: newClaimed,
          ro: Math.min(r.ro, a4OfficerMaxMark),
          rev: Math.min(r.rev, a4OfficerMaxMark),
        };
      })
    );
  }, [a4CadreMarks, a4OfficerMaxMark]);

  const addRowA4 = () => {
    setRowsA4((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        srNo: prev.length + 1,
        level: 'UG',
        title: '',
        numStudents: 4,
        completed: 'Completed',
        addlSupervisors: '',
        claimed: a4CadreMarks.completed,
        ro: a4CadreMarks.completed,
        rev: a4CadreMarks.completed,
      },
    ]);
  };

  const totalG_A4 = Math.min(maxMarksA.A4, rowsA4.reduce((s, r) => s + (Number(r.claimed) || 0), 0));

  // ----------------------------------------------------
  // TABLE A5 STATE - 6 standard statutory OBE activities
  // ----------------------------------------------------
  // Max Marks claimed for each activity in Table A5:
  // - P: 3 (options: 0 to 3, step 0.5, total table max: 18)
  // - AssoP / Sr Lec: 5 (options: 0 to 5, step 0.5, total table max: 30)
  // - AP / Lec: 7 (options: 0 to 7, step 0.5, total table max: 42)
  const maxMarkPerActivityA5 = React.useMemo(() => {
    if (cadre === 'P') return 3;
    if (cadre === 'AssoP' || cadre === 'Sr Lec') return 5;
    return 7;
  }, [cadre]);

  const a5MarkOptions = React.useMemo(() => {
    const opts: number[] = [];
    for (let i = 0; i <= maxMarkPerActivityA5 + 0.001; i += 0.5) {
      opts.push(Math.round(i * 10) / 10);
    }
    return opts;
  }, [maxMarkPerActivityA5]);

  const [rowsA5, setRowsA5] = useState([
    { id: '1', srNo: 1, activity: 'Identification of Curriculum Gaps with respect to POs and PSOs', claimed: 0, ro: 0, rev: 0 },
    { id: '2', srNo: 2, activity: 'Activities conducted for bridging the gap', claimed: 0, ro: 0, rev: 0 },
    { id: '3', srNo: 3, activity: 'COs-POs/ PSOs Mapping', claimed: 0, ro: 0, rev: 0 },
    { id: '4', srNo: 4, activity: 'Assessment Methods for COs, COs-POs / PSOs', claimed: 0, ro: 0, rev: 0 },
    { id: '5', srNo: 5, activity: 'Computation of Attainment', claimed: 0, ro: 0, rev: 0 },
    { id: '6', srNo: 6, activity: 'Observations and Action Plans', claimed: 0, ro: 0, rev: 0 },
  ]);

  // Synchronize marks when cadre changes
  React.useEffect(() => {
    setRowsA5((prev) =>
      prev.map((r) => ({
        ...r,
        claimed: Math.min(r.claimed, maxMarkPerActivityA5),
        ro: Math.min(r.ro, maxMarkPerActivityA5),
        rev: Math.min(r.rev, maxMarkPerActivityA5),
      }))
    );
  }, [maxMarkPerActivityA5]);

  const totalC_A5 = Math.min(maxMarksA.A5, rowsA5.reduce((s, r) => s + (Number(r.claimed) || 0), 0));
  const totalRO_A5 = Math.min(maxMarksA.A5, rowsA5.reduce((s, r) => s + (Number(r.ro) || 0), 0));
  const totalRev_A5 = Math.min(maxMarksA.A5, rowsA5.reduce((s, r) => s + (Number(r.rev) || 0), 0));

  // ----------------------------------------------------
  // TABLE A6 STATE - Result Analysis (Matching image_5051e516.png)
  // ----------------------------------------------------
  // TABLE A6 STATE - Result Analysis (Matching image_5051e516.png & image_a12f9469.png)
  // ----------------------------------------------------
  const [rowsA6, setRowsA6] = useState([
    {
      id: '1',
      srNo: 1,
      sem: 'Sem II of 1st AY',
      classVal: 'SE(Ai & DS)',
      course: 'CT',
      appeared: 78 as number | '',
      currentResult: 90 as number | '',
      avgResult: 95 as number | '',
      o: 9 as number | '',
      a: 18 as number | '',
      b: 27 as number | '',
      c: 10 as number | '',
      d: 10 as number | '',
      f: 4 as number | '',
      pi: 0.751 as number | '',
      scoreClaimed: 15.02 as number | '', // J = I * 20 (cadreMax for AP)
      riseFallPct: -5 as number | '', // K = F - G
      marksRiseFall: -2.5 as number | '', // >=5% fall: -2.5M
      totalClaimed: 12.52 as number | '', // M = J + L
      ro: 12.52 as number | '',
      rev: 12.52 as number | '',
    },
    {
      id: '2',
      srNo: 2,
      sem: 'Sem II of 1st AY',
      classVal: 'TE(Ai & DS)',
      course: 'Operating Systems',
      appeared: 72 as number | '',
      currentResult: 92 as number | '',
      avgResult: 90 as number | '',
      o: 12 as number | '',
      a: 24 as number | '',
      b: 22 as number | '',
      c: 8 as number | '',
      d: 4 as number | '',
      f: 2 as number | '',
      pi: 0.833 as number | '',
      scoreClaimed: 16.66 as number | '', // J = I * 20
      riseFallPct: 2 as number | '', // K = F - G (2% rise)
      marksRiseFall: 1.0 as number | '', // 2% rise: +1.0M
      totalClaimed: 17.66 as number | '', // M = J + L
      ro: 17.66 as number | '',
      rev: 17.66 as number | '',
    },
    {
      id: '3',
      srNo: 3,
      sem: 'Sem I of 2nd AY',
      classVal: 'BE(Ai & DS)',
      course: 'Deep Learning',
      appeared: 68 as number | '',
      currentResult: 95 as number | '',
      avgResult: 91 as number | '',
      o: 15 as number | '',
      a: 25 as number | '',
      b: 18 as number | '',
      c: 6 as number | '',
      d: 3 as number | '',
      f: 1 as number | '',
      pi: 0.871 as number | '',
      scoreClaimed: 17.42 as number | '', // J = I * 20
      riseFallPct: 4 as number | '', // K = F - G (4% rise)
      marksRiseFall: 2.0 as number | '', // 4% rise: +2.0M
      totalClaimed: 19.42 as number | '', // M = J + L
      ro: 19.42 as number | '',
      rev: 19.42 as number | '',
    },
    {
      id: '4',
      srNo: 4,
      sem: 'Sem I of 2nd AY',
      classVal: '',
      course: '',
      appeared: '' as number | '',
      currentResult: '' as number | '',
      avgResult: '' as number | '',
      o: '' as number | '',
      a: '' as number | '',
      b: '' as number | '',
      c: '' as number | '',
      d: '' as number | '',
      f: '' as number | '',
      pi: '' as number | '',
      scoreClaimed: '' as number | '',
      riseFallPct: '' as number | '',
      marksRiseFall: '' as number | '',
      totalClaimed: '' as number | '',
      ro: '' as number | '',
      rev: '' as number | '',
    },
    {
      id: '5',
      srNo: 5,
      sem: 'Sem I of 2nd AY',
      classVal: '',
      course: '',
      appeared: '' as number | '',
      currentResult: '' as number | '',
      avgResult: '' as number | '',
      o: '' as number | '',
      a: '' as number | '',
      b: '' as number | '',
      c: '' as number | '',
      d: '' as number | '',
      f: '' as number | '',
      pi: '' as number | '',
      scoreClaimed: '' as number | '',
      riseFallPct: '' as number | '',
      marksRiseFall: '' as number | '',
      totalClaimed: '' as number | '',
      ro: '' as number | '',
      rev: '' as number | '',
    },
    {
      id: '6',
      srNo: 6,
      sem: 'Sem I of 2nd AY',
      classVal: '',
      course: '',
      appeared: '' as number | '',
      currentResult: '' as number | '',
      avgResult: '' as number | '',
      o: '' as number | '',
      a: '' as number | '',
      b: '' as number | '',
      c: '' as number | '',
      d: '' as number | '',
      f: '' as number | '',
      pi: '' as number | '',
      scoreClaimed: '' as number | '',
      riseFallPct: '' as number | '',
      marksRiseFall: '' as number | '',
      totalClaimed: '' as number | '',
      ro: '' as number | '',
      rev: '' as number | '',
    },
  ]);

  const addRowA6 = () => {
    setRowsA6((prev) => {
      const nextSr = prev.length + 1;
      const defaultSem = nextSr > 3 ? 'Sem I of 2nd AY' : 'Sem II of 1st AY';
      return [
        ...prev,
        {
          id: Date.now().toString(),
          srNo: nextSr,
          sem: defaultSem,
          classVal: '',
          course: '',
          appeared: '',
          currentResult: '',
          avgResult: '',
          o: '',
          a: '',
          b: '',
          c: '',
          d: '',
          f: '',
          pi: '',
          scoreClaimed: '',
          riseFallPct: '',
          marksRiseFall: '',
          totalClaimed: '',
          ro: '',
          rev: '',
        },
      ];
    });
  };

  // Helper for Table A6 Column L (Guidelines: Rise/Fall in result vs 3-yr avg)
  // >=5% rise or fall – ±2.5 Marks, 4 % rise or fall - ± 2 Marks, 3 % rise or fall - ± 1.5 Marks, 2 % rise or fall- ± 1 Marks, 1% rise or fall - ± 0.5 Marks
  // The Average of last 3 years will not be factored for new subjects or where previous result is unavailable.
  const calculateMarksDueToRiseFall = (diff: number | '', avgG: number | ''): number | '' => {
    if (diff === '' || diff === undefined || isNaN(Number(diff))) return '';
    if (avgG === '' || avgG === undefined || isNaN(Number(avgG)) || Number(avgG) === 0) {
      return 0; // Not factored in case of introduction of new course
    }
    const k = Number(diff);
    const absK = Math.abs(k);
    const sign = k >= 0 ? 1 : -1;
    if (absK >= 5) return sign * 2.5;
    if (absK >= 4) return sign * 2.0;
    if (absK >= 3) return sign * 1.5;
    if (absK >= 2) return sign * 1.0;
    if (absK >= 1) return sign * 0.5;
    return 0;
  };

  const updateRowA6 = (id: string, field: string, val: any) => {
    setRowsA6((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const updated: any = { ...r, [field]: val };
        const cadreMax = maxMarksA.A6;

        // Auto-calculate grades sum, PI (Col I), and Score Claimed (Col J)
        if (['o', 'a', 'b', 'c', 'd', 'f', 'appeared'].includes(field)) {
          const numO = Number(updated.o) || 0;
          const numA = Number(updated.a) || 0;
          const numB = Number(updated.b) || 0;
          const numC = Number(updated.c) || 0;
          const numD = Number(updated.d) || 0;
          const numF = Number(updated.f) || 0;
          const totalGrades = numO + numA + numB + numC + numD + numF;

          if (field !== 'appeared' && totalGrades > 0) {
            if (updated.appeared === '' || updated.appeared === 0) {
              updated.appeared = totalGrades;
            }
          }

          const app = Number(updated.appeared);
          if (app > 0) {
            // Formula 4: I = {1.0*(O+A)+0.8*B+0.6*C+0.4*D+0.0*F}/Col E
            const weightedNumerator =
              1.0 * (numO + numA) + 0.8 * numB + 0.6 * numC + 0.4 * numD + 0.0 * numF;
            const computedI = parseFloat((weightedNumerator / app).toFixed(3));
            updated.pi = computedI;

            // Formula 4: J = I * Max Marks assigned at Table A6 for Cadre
            const computedJ = parseFloat((computedI * cadreMax).toFixed(2));
            updated.scoreClaimed = computedJ;

            // Formula 7: M = J + L
            const lVal = updated.marksRiseFall !== '' ? Number(updated.marksRiseFall) : 0;
            updated.totalClaimed = parseFloat((computedJ + lVal).toFixed(2));
          }
        }

        // Auto-calculate K = F - G and L based on Guidelines
        if (field === 'currentResult' || field === 'avgResult') {
          if (updated.currentResult !== '' && updated.currentResult !== undefined) {
            const f = Number(updated.currentResult);
            if (
              updated.avgResult !== '' &&
              updated.avgResult !== undefined &&
              Number(updated.avgResult) > 0
            ) {
              const g = Number(updated.avgResult);
              // Formula 5: K = F - G
              const diff = parseFloat((f - g).toFixed(2));
              updated.riseFallPct = diff;

              // Formula 6: Column L Guidelines
              const computedL = calculateMarksDueToRiseFall(diff, g);
              updated.marksRiseFall = computedL;

              // Formula 7: M = J + L
              const jVal = updated.scoreClaimed !== '' ? Number(updated.scoreClaimed) : 0;
              const lVal = computedL !== '' ? Number(computedL) : 0;
              if (updated.scoreClaimed !== '') {
                updated.totalClaimed = parseFloat((jVal + lVal).toFixed(2));
              }
            } else {
              // New subject / G not available
              updated.riseFallPct = '';
              updated.marksRiseFall = 0;
              if (updated.scoreClaimed !== '') {
                updated.totalClaimed = Number(updated.scoreClaimed);
              }
            }
          }
        }

        // If user directly modifies K (Rise/Fall %)
        if (field === 'riseFallPct') {
          const computedL = calculateMarksDueToRiseFall(updated.riseFallPct, updated.avgResult);
          updated.marksRiseFall = computedL;
          const jVal = updated.scoreClaimed !== '' ? Number(updated.scoreClaimed) : 0;
          const lVal = computedL !== '' ? Number(computedL) : 0;
          if (updated.scoreClaimed !== '') {
            updated.totalClaimed = parseFloat((jVal + lVal).toFixed(2));
          }
        }

        // If user directly modifies J (Score Claimed) or L (Marks due to Rise/Fall)
        if (field === 'scoreClaimed' || field === 'marksRiseFall') {
          const sc = updated.scoreClaimed !== '' ? Number(updated.scoreClaimed) : 0;
          const mrf = updated.marksRiseFall !== '' ? Number(updated.marksRiseFall) : 0;
          if (updated.scoreClaimed !== '') {
            updated.totalClaimed = parseFloat((sc + mrf).toFixed(2));
          }
        }

        // If user directly modifies PI (I)
        if (field === 'pi') {
          if (updated.pi !== '') {
            const computedJ = parseFloat((Number(updated.pi) * cadreMax).toFixed(2));
            updated.scoreClaimed = computedJ;
            const lVal = updated.marksRiseFall !== '' ? Number(updated.marksRiseFall) : 0;
            updated.totalClaimed = parseFloat((computedJ + lVal).toFixed(2));
          }
        }

        return updated;
      })
    );
  };

  const activeRowsA6 = rowsA6.filter(
    (r) =>
      (r.totalClaimed !== '' && Number(r.totalClaimed) > 0) ||
      (r.course && r.course.trim().length > 0) ||
      (r.classVal && r.classVal.trim().length > 0)
  );
  const rowsToAvgA6 = activeRowsA6.length > 0 ? activeRowsA6 : rowsA6.slice(0, 1);

  const avgM_A6 =
    rowsToAvgA6.length > 0
      ? (
          rowsToAvgA6.reduce((s, r) => s + (Number(r.totalClaimed) || 0), 0) /
          rowsToAvgA6.length
        ).toFixed(2)
      : '0.00';

  const avgRO_A6 =
    rowsToAvgA6.some((r) => r.ro !== '' && r.ro !== undefined)
      ? (
          rowsToAvgA6.reduce((s, r) => s + (Number(r.ro) || 0), 0) /
          rowsToAvgA6.filter((r) => r.ro !== '' && r.ro !== undefined).length
        ).toFixed(2)
      : '-';

  const avgRev_A6 =
    rowsToAvgA6.some((r) => r.rev !== '' && r.rev !== undefined)
      ? (
          rowsToAvgA6.reduce((s, r) => s + (Number(r.rev) || 0), 0) /
          rowsToAvgA6.filter((r) => r.rev !== '' && r.rev !== undefined).length
        ).toFixed(2)
      : '-';

  return (
    <div className="space-y-6 text-slate-800">
      {/* 1. Header Banner */}
      <SectionHeader title="Section IV – Evaluation Matrix" />

      {/* 2. Subsection A Header */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
        <h3 className="text-sm sm:text-base font-bold text-blue-950">
          A. Teaching, Learning, Feedback, Evaluation & Assessment (Marks for P: 100, AssoP/ Sr Lec: 150, AP/ Lec: 200)
        </h3>
      </div>

      {/* ---------------------------------------------------- */}
      {/* TABLE A1 */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-a1' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              1. Table A1. Teaching Process (Max marks for P: 40, AssoP/ Sr Lec: 60, AP/ Lec: 80 • Candidate Max: {maxMarksA.A1})
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Provide details of Teaching and attach proof.
            </p>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE A1
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[850px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2 border-r border-blue-200">Sem</th>
                  <th className="p-2 border-r border-blue-200">Course (Subject) Sr No</th>
                  <th className="p-2 border-r border-blue-200">Class</th>
                  <th className="p-2 border-r border-blue-200">Name of the Course (Subject) taught</th>
                  <th className="p-2 border-r border-blue-200">Course Type (Th/Lab /Tut)</th>
                  <th className="p-2 border-r border-blue-200">No. of Th/Lab /Tut hours scheduled</th>
                  <th className="p-2 border-r border-blue-200">No. of Th/Lab /Tut hours conducted</th>
                  <th className="p-2 border-r border-blue-200">
                    Marks claimed by faculty<br />
                    <span className="font-normal text-[10px]">H=((G/F)* Max Marks assigned for Table A1&#125;</span>
                  </th>
                  <th colSpan={2} className="p-1 border-b border-blue-200">
                    Marks assessed on Col H by
                  </th>
                  <th className="p-2"></th>
                </tr>
                <tr className="border-b border-blue-200 bg-blue-50/40 text-blue-900 font-bold text-center text-[11px]">
                  <th className="p-1 border-r border-blue-200">A</th>
                  <th className="p-1 border-r border-blue-200">B</th>
                  <th className="p-1 border-r border-blue-200">C</th>
                  <th className="p-1 border-r border-blue-200">D</th>
                  <th className="p-1 border-r border-blue-200">E</th>
                  <th className="p-1 border-r border-blue-200">F</th>
                  <th className="p-1 border-r border-blue-200">G</th>
                  <th className="p-1 border-r border-blue-200">H</th>
                  <th className="p-1 border-r border-blue-200 w-24">Reporting Officer (I)</th>
                  <th className="p-1 border-r border-blue-200 w-24">Reviewing Officer (J)</th>
                  <th className="p-1 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {rowsA1.map((r, i) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-1.5 border-r border-blue-200">
                      <select
                        value={r.sem}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRowsA1((prev) => prev.map((item) => (item.id === r.id ? { ...item, sem: val } : item)));
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs font-medium text-slate-700"
                      >
                        <option value="Sem I of 1st AY">Sem I of 1st AY</option>
                        <option value="Sem II of 1st AY">Sem II of 1st AY</option>
                        <option value="Sem I of 2nd AY">Sem I of 2nd AY</option>
                        <option value="Sem II of 2nd AY">Sem II of 2nd AY</option>
                      </select>
                    </td>
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">
                      {r.srNo}
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <select
                        value={r.classVal}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRowsA1((prev) => prev.map((item) => (item.id === r.id ? { ...item, classVal: val } : item)));
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      >
                        <option value="SE AI&DS">SE AI&DS</option>
                        <option value="TE AI&DS">TE AI&DS</option>
                        <option value="BE AI&DS">BE AI&DS</option>
                        <option value="ME CSE">ME CSE</option>
                      </select>
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.course}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRowsA1((prev) => prev.map((item) => (item.id === r.id ? { ...item, course: val } : item)));
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="text"
                        value={r.type}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRowsA1((prev) => prev.map((item) => (item.id === r.id ? { ...item, type: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.sched}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA1((prev) => prev.map((item) => (item.id === r.id ? { ...item, sched: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.cond}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA1((prev) => prev.map((item) => (item.id === r.id ? { ...item, cond: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.claimed}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA1((prev) => prev.map((item) => (item.id === r.id ? { ...item, claimed: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.ro}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA1((prev) => prev.map((item) => (item.id === r.id ? { ...item, ro: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.rev}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA1((prev) => prev.map((item) => (item.id === r.id ? { ...item, rev: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => setRowsA1((prev) => prev.filter((item) => item.id !== r.id))}
                        className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"
                        title="Delete row"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Average Box & Add Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-3 text-xs font-bold text-blue-900">
              <span>Average Total of Column H</span>
              <div className="px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-950 font-black">
                {avgH_A1}
              </div>
            </div>
            <button
              type="button"
              onClick={addRowA1}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Row</span>
            </button>
          </div>

          {/* Remarks Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reporting Officer (if any):
              </label>
              <textarea
                rows={3}
                value={remarks.a1.ro}
                onChange={(e) => updateRemark('a1', 'ro', e.target.value)}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name</span>
                <input
                  type="text"
                  value={remarks.a1.roName}
                  onChange={(e) => updateRemark('a1', 'roName', e.target.value)}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reviewing Officer (if any):
              </label>
              <textarea
                rows={3}
                value={remarks.a1.rev}
                onChange={(e) => updateRemark('a1', 'rev', e.target.value)}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name</span>
                <input
                  type="text"
                  value={remarks.a1.revName}
                  onChange={(e) => updateRemark('a1', 'revName', e.target.value)}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 italic">
            <strong>Note:</strong> Add more rows, if subjects are more than the rows given here.
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE A2 */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-a2' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              2. Table A2. Students' Feedback (Max marks for P: 10, AssoP/ Sr Lec: 15, AP/ Lec: 20)
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Provide details for students' feedback and attach proof.
            </p>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE A2
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[850px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2 border-r border-blue-200">Sr. No.</th>
                  <th className="p-2 border-r border-blue-200">Courses taught Sr No</th>
                  <th className="p-2 border-r border-blue-200">Class</th>
                  <th className="p-2 border-r border-blue-200">Name of the Course Taught</th>
                  <th className="p-2 border-r border-blue-200">Course Type (Th/Lab /Tut)</th>
                  <th className="p-2 border-r border-blue-200">MSE Feed back Rating on scale of 5</th>
                  <th className="p-2 border-r border-blue-200">ESE Feed back rating on scale of 5</th>
                  <th className="p-2 border-r border-blue-200">Addition of F and G column</th>
                  <th className="p-2 border-r border-blue-200">
                    Marks claimed by Faculty<br />
                    <span className="font-normal text-[10px]">Total I = (H/10) x Max Marks Assigned</span>
                  </th>
                  <th colSpan={2} className="p-1 border-b border-blue-200">
                    Marks assessed on Average Grand Total of Col I by
                  </th>
                  <th className="p-2"></th>
                </tr>
                <tr className="border-b border-blue-200 bg-blue-50/40 text-blue-900 font-bold text-center text-[11px]">
                  <th className="p-1 border-r border-blue-200">A</th>
                  <th className="p-1 border-r border-blue-200">B</th>
                  <th className="p-1 border-r border-blue-200">C</th>
                  <th className="p-1 border-r border-blue-200">D</th>
                  <th className="p-1 border-r border-blue-200">E</th>
                  <th className="p-1 border-r border-blue-200">F</th>
                  <th className="p-1 border-r border-blue-200">G</th>
                  <th className="p-1 border-r border-blue-200">H</th>
                  <th className="p-1 border-r border-blue-200">I</th>
                  <th className="p-1 border-r border-blue-200 w-24">Reporting Officer (J)</th>
                  <th className="p-1 border-r border-blue-200 w-24">Reviewing Officer (K)</th>
                  <th className="p-1 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {rowsA2.map((r) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">
                      {r.srNo}
                    </td>
                    <td className="p-2 text-center border-r border-blue-200">
                      {r.courseSr}
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <select
                        value={r.classVal}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRowsA2((prev) => prev.map((item) => (item.id === r.id ? { ...item, classVal: val } : item)));
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      >
                        <option value="FE AI&DS">FE AI&DS</option>
                        <option value="SE AI&DS">SE AI&DS</option>
                        <option value="TE AI&DS">TE AI&DS</option>
                        <option value="BE AI&DS">BE AI&DS</option>
                        <option value="ME CSE">ME CSE</option>
                      </select>
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.course}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRowsA2((prev) => prev.map((item) => (item.id === r.id ? { ...item, course: val } : item)));
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="text"
                        value={r.type}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRowsA2((prev) => prev.map((item) => (item.id === r.id ? { ...item, type: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.1"
                        value={r.mse}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA2((prev) => prev.map((item) => (item.id === r.id ? { ...item, mse: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.1"
                        value={r.ese}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA2((prev) => prev.map((item) => (item.id === r.id ? { ...item, ese: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center font-bold text-blue-900">
                      {(Number(r.mse) + Number(r.ese)).toFixed(1)}
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.1"
                        value={r.claimed}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA2((prev) => prev.map((item) => (item.id === r.id ? { ...item, claimed: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.1"
                        value={r.ro}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA2((prev) => prev.map((item) => (item.id === r.id ? { ...item, ro: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.1"
                        value={r.rev}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA2((prev) => prev.map((item) => (item.id === r.id ? { ...item, rev: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => setRowsA2((prev) => prev.filter((item) => item.id !== r.id))}
                        className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-3 text-xs font-bold text-blue-900">
              <span>Average Total of Column I</span>
              <div className="px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-950 font-black">
                {avgI_A2}
              </div>
            </div>
            <button
              type="button"
              onClick={addRowA2}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Row</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reporting Officer (if any):
              </label>
              <textarea
                rows={3}
                value={remarks.a2.ro}
                onChange={(e) => updateRemark('a2', 'ro', e.target.value)}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name and signature</span>
                <input
                  type="text"
                  value={remarks.a2.roName}
                  onChange={(e) => updateRemark('a2', 'roName', e.target.value)}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reviewing Officer (if any):
              </label>
              <textarea
                rows={3}
                value={remarks.a2.rev}
                onChange={(e) => updateRemark('a2', 'rev', e.target.value)}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name and signature</span>
                <input
                  type="text"
                  value={remarks.a2.revName}
                  onChange={(e) => updateRemark('a2', 'revName', e.target.value)}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE A3 */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-a3' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-2.5">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              3. Table A3. Allied T-L-E Activities (Max marks for P: 12, Asso P/ Sr Lec: 15, AP/ Lec: 18)
            </h4>
            <div className="p-2.5 bg-blue-50/70 border border-blue-200 rounded-lg text-xs text-slate-700">
              <span className="font-bold text-blue-900 mr-1.5">Marks Scheme:</span>
              <span className="font-medium text-slate-800">
                <span className="font-semibold text-blue-950">P:</span> Six listed categories; 2 marks each (Max: 12) &nbsp;•&nbsp; 
                <span className="font-semibold text-blue-950">AssoP / Sr Lec:</span> Six categories; 2.5 marks each (Max: 15) &nbsp;•&nbsp; 
                <span className="font-semibold text-blue-950">AP / Lec:</span> Six categories; 3 marks each (Max: 18)
              </span>
              <div className="mt-1 text-[11px] text-blue-900 font-semibold flex flex-wrap items-center gap-1.5">
                <span>Active Cadre:</span>
                <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase">{cadre}</span>
                <span>• Allowed Claim per Category:</span>
                <span className="font-black text-blue-950 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200">
                  0 to {maxMarkPerActivityA3} (interval of 0.5)
                </span>
                <span>• Table Max:</span>
                <span className="font-black text-blue-950 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200">
                  {maxMarkPerActivityA3 * 6} Marks
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE A3
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2 border-r border-blue-200 w-16">Sr No</th>
                  <th className="p-2 border-r border-blue-200">Activity</th>
                  <th className="p-2 border-r border-blue-200 w-32">Activity Conducted (Yes/No)</th>
                  <th className="p-2 border-r border-blue-200 w-32">Marks claimed by Faculty (Max: {maxMarkPerActivityA3})</th>
                  <th colSpan={2} className="p-1 border-b border-blue-200">Marks assessed by</th>
                </tr>
                <tr className="border-b border-blue-200 bg-blue-50/40 text-blue-900 font-bold text-center text-[11px]">
                  <th className="p-1 border-r border-blue-200">A</th>
                  <th className="p-1 border-r border-blue-200">B</th>
                  <th className="p-1 border-r border-blue-200">C</th>
                  <th className="p-1 border-r border-blue-200">D</th>
                  <th className="p-1 border-r border-blue-200 w-28">Reporting Officer (E)</th>
                  <th className="p-1 border-r border-blue-200 w-28">Reviewing Officer (F)</th>
                </tr>
              </thead>
              <tbody>
                {rowsA3.map((r) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">
                      {r.srNo}
                    </td>
                    <td className="p-2 border-r border-blue-200 font-medium text-slate-800">
                      {r.activity}
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.conducted}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRowsA3((prev) => prev.map((item) => (item.id === r.id ? { ...item, conducted: val } : item)));
                        }}
                        className="px-2 py-1 bg-white border border-blue-200 rounded text-xs cursor-pointer"
                      >
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.claimed}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA3((prev) => prev.map((item) => (item.id === r.id ? { ...item, claimed: val } : item)));
                        }}
                        className="w-20 px-2 py-1 bg-white border border-blue-300 rounded text-center text-xs font-bold text-blue-900 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer shadow-2xs"
                      >
                        {a3MarkOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.ro}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA3((prev) => prev.map((item) => (item.id === r.id ? { ...item, ro: val } : item)));
                        }}
                        className="w-20 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                      >
                        {a3MarkOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.rev}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA3((prev) => prev.map((item) => (item.id === r.id ? { ...item, rev: val } : item)));
                        }}
                        className="w-20 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                      >
                        {a3MarkOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-bold text-blue-900 pt-1">
            <div>
              <span>Total of Column D (Upto the Max Marks allotted for Table A3 for a cadre)</span>
              <p className="text-[11px] font-normal text-slate-600 mt-0.5">
                Prof: Six listed activity categories; 2 marks each &nbsp;|&nbsp; AssoP/ Sr Lec: Six categories; 2.5 marks each &nbsp;|&nbsp; AP/ Lec: Six categories; 3 marks each
              </p>
            </div>
            <div className="px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-950 font-black self-start sm:self-auto">
              {totalD_A3}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reporting Officer (if any):
              </label>
              <textarea
                rows={3}
                value={remarks.a3.ro}
                onChange={(e) => updateRemark('a3', 'ro', e.target.value)}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name and signature</span>
                <input
                  type="text"
                  value={remarks.a3.roName}
                  onChange={(e) => updateRemark('a3', 'roName', e.target.value)}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reviewing Officer (if any):
              </label>
              <textarea
                rows={3}
                value={remarks.a3.rev}
                onChange={(e) => updateRemark('a3', 'rev', e.target.value)}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name and signature</span>
                <input
                  type="text"
                  value={remarks.a3.revName}
                  onChange={(e) => updateRemark('a3', 'revName', e.target.value)}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 italic">
            <strong>Note:</strong> * Lesson Plan Format promulgated vide Office Order Dr DYPP/PR/285/24 dated 10/12/2024.
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE A4 */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-a4' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-2.5">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              3. Table A4. Diploma/ UG/ PG / Mini Projects Guided (Max marks for P: 10, Asso P/ Sr Lec: 15, AP/ Lec: 20)
            </h4>
            <div className="p-2.5 bg-blue-50/70 border border-blue-200 rounded-lg text-xs text-slate-700">
              <span className="font-bold text-blue-900 mr-1.5">Marks Scheme:</span>
              <span className="font-medium text-slate-800">
                <span className="font-semibold text-blue-950">P:</span> Completed: 5, Ongoing: 2.5 (Max: 10) &nbsp;•&nbsp; 
                <span className="font-semibold text-blue-950">AssoP / Sr Lec:</span> Completed: 7.5, Ongoing: 4.0 (Max: 15) &nbsp;•&nbsp; 
                <span className="font-semibold text-blue-950">AP / Lec:</span> Completed: 10, Ongoing: 5.0 (Max: 20)
              </span>
              <div className="mt-1 text-[11px] text-blue-900 font-semibold flex flex-wrap items-center gap-1.5">
                <span>Active Cadre:</span>
                <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase">{cadre}</span>
                <span>• Faculty Claim Options:</span>
                <span className="font-black text-blue-950 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200">
                  Completed: {a4CadreMarks.completed} | Ongoing: {a4CadreMarks.ongoing}
                </span>
                <span>• Table Max:</span>
                <span className="font-black text-blue-950 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200">
                  {maxMarksA.A4} Marks
                </span>
                <span>• RO & Rev Dropdown:</span>
                <span className="font-black text-blue-950 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200">
                  0 to {a4OfficerMaxMark} (interval 0.5)
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Provide details of projects/ mini projects and attach Proof. UGC CARE indexed paper by UG/PG students earns up to 5 bonus marks.
            </p>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE A4
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2 border-r border-blue-200 w-14">Sr No</th>
                  <th className="p-2 border-r border-blue-200 w-28">Diploma/ UG/ PG</th>
                  <th className="p-2 border-r border-blue-200">Title of the Project/Mini project</th>
                  <th className="p-2 border-r border-blue-200 w-24">Nos of students in project/ Mini project</th>
                  <th className="p-2 border-r border-blue-200 w-32">Completed Projects/ Mini projects</th>
                  <th className="p-2 border-r border-blue-200 w-28">No of Addl Supervisors (if any)</th>
                  <th className="p-2 border-r border-blue-200 w-40">Marks Claimed by Faculty</th>
                  <th className="p-2 border-r border-blue-200 w-32">Marks by Reporting Officer (Max: {a4OfficerMaxMark})</th>
                  <th className="p-2 border-r border-blue-200 w-32">Marks by Reviewing Officer (Max: {a4OfficerMaxMark})</th>
                  <th className="p-2 w-12"></th>
                </tr>
                <tr className="border-b border-blue-200 bg-blue-50/40 text-blue-900 font-bold text-center text-[11px]">
                  <th className="p-1 border-r border-blue-200">A</th>
                  <th className="p-1 border-r border-blue-200">B</th>
                  <th className="p-1 border-r border-blue-200">C</th>
                  <th className="p-1 border-r border-blue-200">D</th>
                  <th className="p-1 border-r border-blue-200">E</th>
                  <th className="p-1 border-r border-blue-200">F</th>
                  <th className="p-1 border-r border-blue-200">G</th>
                  <th className="p-1 border-r border-blue-200">H</th>
                  <th className="p-1 border-r border-blue-200">I</th>
                  <th className="p-1"></th>
                </tr>
              </thead>
              <tbody>
                {rowsA4.map((r) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{r.srNo}</td>
                    <td className="p-1.5 border-r border-blue-200">
                      <select
                        value={r.level}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRowsA4((prev) => prev.map((item) => (item.id === r.id ? { ...item, level: val } : item)));
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs cursor-pointer focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      >
                        <option value="UG">UG</option>
                        <option value="PG">PG</option>
                        <option value="Diploma">Diploma</option>
                        <option value="Mini Project">Mini Project</option>
                      </select>
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.title}
                        placeholder="Project Title"
                        onChange={(e) => {
                          const val = e.target.value;
                          setRowsA4((prev) => prev.map((item) => (item.id === r.id ? { ...item, title: val } : item)));
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={r.numStudents}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA4((prev) => prev.map((item) => (item.id === r.id ? { ...item, numStudents: val } : item)));
                        }}
                        className="w-16 px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.completed}
                        onChange={(e) => {
                          const val = e.target.value as 'Completed' | 'Ongoing';
                          const autoClaimed = val === 'Completed' ? a4CadreMarks.completed : a4CadreMarks.ongoing;
                          setRowsA4((prev) =>
                            prev.map((item) =>
                              item.id === r.id
                                ? { ...item, completed: val, claimed: autoClaimed, ro: autoClaimed, rev: autoClaimed }
                                : item
                            )
                          );
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs font-semibold cursor-pointer focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      >
                        <option value="Completed">Completed</option>
                        <option value="Ongoing">Ongoing</option>
                      </select>
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="text"
                        value={r.addlSupervisors}
                        placeholder="e.g. None"
                        onChange={(e) => {
                          const val = e.target.value;
                          setRowsA4((prev) => prev.map((item) => (item.id === r.id ? { ...item, addlSupervisors: val } : item)));
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.claimed}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          const syncCompleted: 'Completed' | 'Ongoing' =
                            val === a4CadreMarks.completed ? 'Completed' : val === a4CadreMarks.ongoing ? 'Ongoing' : r.completed;
                          setRowsA4((prev) =>
                            prev.map((item) =>
                              item.id === r.id
                                ? { ...item, claimed: val, completed: syncCompleted }
                                : item
                            )
                          );
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-300 rounded text-center text-xs font-bold text-blue-900 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer shadow-2xs"
                      >
                        <option value={0}>0 (None)</option>
                        <option value={a4CadreMarks.completed}>
                          {a4CadreMarks.completed} (Completed)
                        </option>
                        <option value={a4CadreMarks.ongoing}>
                          {a4CadreMarks.ongoing} (Ongoing)
                        </option>
                      </select>
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.ro}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA4((prev) => prev.map((item) => (item.id === r.id ? { ...item, ro: val } : item)));
                        }}
                        className="w-20 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                      >
                        {a4OfficerMarkOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.rev}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA4((prev) => prev.map((item) => (item.id === r.id ? { ...item, rev: val } : item)));
                        }}
                        className="w-20 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                      >
                        {a4OfficerMarkOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => setRowsA4((prev) => prev.filter((item) => item.id !== r.id))}
                        className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"
                        title="Delete Row"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-blue-900">
              <span>Total of Column G (Upto the Max Marks allotted for Table A4 for a cadre):</span>
              <div className="px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-950 font-black">
                {totalG_A4.toFixed(1)} / {maxMarksA.A4}
              </div>
              <span className="text-slate-500 font-medium">| RO Assessed:</span>
              <div className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-bold">
                {Math.min(maxMarksA.A4, rowsA4.reduce((s, r) => s + (Number(r.ro) || 0), 0)).toFixed(1)}
              </div>
              <span className="text-slate-500 font-medium">| Rev Assessed:</span>
              <div className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-bold">
                {Math.min(maxMarksA.A4, rowsA4.reduce((s, r) => s + (Number(r.rev) || 0), 0)).toFixed(1)}
              </div>
            </div>
            <button
              type="button"
              onClick={addRowA4}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Row</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reporting Officer (if any):
              </label>
              <textarea
                rows={3}
                value={remarks.a4.ro}
                onChange={(e) => updateRemark('a4', 'ro', e.target.value)}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name and signature</span>
                <input
                  type="text"
                  value={remarks.a4.roName}
                  onChange={(e) => updateRemark('a4', 'roName', e.target.value)}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reviewing Officer (if any):
              </label>
              <textarea
                rows={3}
                value={remarks.a4.rev}
                onChange={(e) => updateRemark('a4', 'rev', e.target.value)}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name and signature</span>
                <input
                  type="text"
                  value={remarks.a4.revName}
                  onChange={(e) => updateRemark('a4', 'revName', e.target.value)}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE A5 */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-a5' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-2.5">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              4. Table A5. Outcome Based Education (Max marks for P: 18, AssoP/ Sr Lec: 30, AP/ Lec: 42)
            </h4>
            <div className="p-2.5 bg-blue-50/70 border border-blue-200 rounded-lg text-xs text-slate-700">
              <span className="font-bold text-blue-900 mr-1.5">Marks Scheme:</span>
              <span className="font-medium text-slate-800">
                <span className="font-semibold text-blue-950">P:</span> Six OBE activities; 3 marks each (Max: 18) &nbsp;•&nbsp; 
                <span className="font-semibold text-blue-950">AssoP / Sr Lec:</span> Six activities; 5 marks each (Max: 30) &nbsp;•&nbsp; 
                <span className="font-semibold text-blue-950">AP / Lec:</span> Six activities; 7 marks each (Max: 42)
              </span>
              <div className="mt-1 text-[11px] text-blue-900 font-semibold flex flex-wrap items-center gap-1.5">
                <span>Active Cadre:</span>
                <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase">{cadre}</span>
                <span>• Max per Activity:</span>
                <span className="font-black text-blue-950 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200">
                  {maxMarkPerActivityA5} Marks
                </span>
                <span>• Allowed Dropdown Range:</span>
                <span className="font-black text-blue-950 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200">
                  0 to {maxMarkPerActivityA5} (interval 0.5)
                </span>
                <span>• Table Max:</span>
                <span className="font-black text-blue-950 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200">
                  {maxMarksA.A5} Marks
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Outcome Based Education criteria mapping across Course Outcomes (COs), Program Outcomes (POs), Program Specific Outcomes (PSOs), Bloom's taxonomy validation, direct & indirect assessment attainment computation.
            </p>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE A5
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2 border-r border-blue-200 w-16">Sr. No.</th>
                  <th className="p-2 border-r border-blue-200">Activity</th>
                  <th className="p-2 border-r border-blue-200 w-36">Marks claimed by faculty (Max: {maxMarkPerActivityA5})</th>
                  <th colSpan={2} className="p-1 border-b border-blue-200">Marks assessed by</th>
                </tr>
                <tr className="border-b border-blue-200 bg-blue-50/40 text-blue-900 font-bold text-center text-[11px]">
                  <th className="p-1 border-r border-blue-200">A</th>
                  <th className="p-1 border-r border-blue-200">B</th>
                  <th className="p-1 border-r border-blue-200">C</th>
                  <th className="p-1 border-r border-blue-200 w-32">Reporting Officer (D) (Max: {maxMarkPerActivityA5})</th>
                  <th className="p-1 border-r border-blue-200 w-32">Reviewing Officer (E) (Max: {maxMarkPerActivityA5})</th>
                </tr>
              </thead>
              <tbody>
                {rowsA5.map((r) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{r.srNo}</td>
                    <td className="p-2 border-r border-blue-200 font-medium text-slate-800">{r.activity}</td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.claimed}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA5((prev) => prev.map((item) => (item.id === r.id ? { ...item, claimed: val } : item)));
                        }}
                        className="w-24 px-2 py-1 bg-white border border-blue-300 rounded text-center text-xs font-bold text-blue-900 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer shadow-2xs"
                      >
                        {a5MarkOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.ro}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA5((prev) => prev.map((item) => (item.id === r.id ? { ...item, ro: val } : item)));
                        }}
                        className="w-24 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                      >
                        {a5MarkOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.rev}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsA5((prev) => prev.map((item) => (item.id === r.id ? { ...item, rev: val } : item)));
                        }}
                        className="w-24 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                      >
                        {a5MarkOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-blue-900 pt-1">
            <div className="flex flex-wrap items-center gap-3">
              <span>Total of Column C for Sr No 1 to 6 (Upto the Max marks allotted for Table A5 for a cadre):</span>
              <div className="px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-950 font-black">
                {totalC_A5.toFixed(1)} / {maxMarksA.A5}
              </div>
              <span className="text-slate-500 font-medium">| RO Assessed:</span>
              <div className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-bold">
                {totalRO_A5.toFixed(1)}
              </div>
              <span className="text-slate-500 font-medium">| Rev Assessed:</span>
              <div className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-bold">
                {totalRev_A5.toFixed(1)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reporting Officer (if any):
              </label>
              <textarea
                rows={3}
                value={remarks.a5.ro}
                onChange={(e) => updateRemark('a5', 'ro', e.target.value)}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name and signature</span>
                <input
                  type="text"
                  value={remarks.a5.roName}
                  onChange={(e) => updateRemark('a5', 'roName', e.target.value)}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reviewing Officer (if any):
              </label>
              <textarea
                rows={3}
                value={remarks.a5.rev}
                onChange={(e) => updateRemark('a5', 'rev', e.target.value)}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name and signature</span>
                <input
                  type="text"
                  value={remarks.a5.revName}
                  onChange={(e) => updateRemark('a5', 'revName', e.target.value)}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE A6 - University / End Semester Result Analysis */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-a6' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              5. Table A6. University/End Semester Result Analysis (Max marks for P: 10, AssoP/ Sr Lec: 15, AP/ Lec: 20)
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Provide details for all Courses and attach proof.
            </p>
          </div>

          {/* Guidelines Banner for Table A6 Calculation Formulas */}
          <div className="bg-blue-50/40 border border-blue-200 rounded-xl p-3.5 text-xs text-slate-700 space-y-2 shadow-2xs">
            <div className="font-bold text-blue-950 text-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              <span>Table A6 Process & Scoring Formulas</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px] text-slate-600 pt-0.5">
              <div className="space-y-1">
                <div>
                  <strong className="text-blue-900">Col H (MSBTE Grade Conversion):</strong>{' '}
                  <span className="font-semibold text-slate-800 bg-white px-1.5 py-0.5 rounded border border-blue-100 text-[10.5px]">
                    (O+A) &gt;75% (&gt;7.5) | B &gt;64%–74% (&gt;6.4–7.4) | C &gt;40%–59% (&gt;4.0–5.9) | F &lt;40% (&lt;4.0)
                  </span>
                </div>
                <div>
                  <strong className="text-blue-900">Col I (PI):</strong>{' '}
                  <code className="text-slate-800 font-semibold bg-white px-1.5 py-0.5 rounded border border-blue-100">
                    I = &#123;1.0*(O+A) + 0.8*B + 0.6*C + 0.4*D + 0.0*F&#125; / Col E
                  </code>
                </div>
                <div>
                  <strong className="text-blue-900">Col J (Score Claimed):</strong>{' '}
                  <code className="text-slate-800 font-semibold bg-white px-1.5 py-0.5 rounded border border-blue-100">
                    J = I * Max Marks for Cadre ({maxMarksA.A6}M)
                  </code>
                </div>
                <div>
                  <strong className="text-blue-900">Col K (Rise / Fall %):</strong>{' '}
                  <code className="text-slate-800 font-semibold bg-white px-1.5 py-0.5 rounded border border-blue-100">
                    K = F - G
                  </code>
                </div>
              </div>

              <div className="space-y-1">
                <div>
                  <strong className="text-blue-900">Col L (Marks due to Rise/Fall):</strong>{' '}
                  <span className="font-medium text-slate-700">
                    ≥5% (±2.5M), 4% (±2M), 3% (±1.5M), 2% (±1M), 1% (±0.5M).
                  </span>{' '}
                  <span className="italic text-slate-500">(Not factored for new subjects).</span>
                </div>
                <div>
                  <strong className="text-blue-900">Col M (Total Claimed):</strong>{' '}
                  <code className="text-slate-800 font-semibold bg-white px-1.5 py-0.5 rounded border border-blue-100">
                    M = J + L
                  </code>
                </div>
              </div>
            </div>

            {/* MSBTE Programs Marks-to-Grades Conversion */}
            <div className="mt-2 pt-2 border-t border-blue-200/80 bg-white/80 rounded-lg p-2.5">
              <div className="font-bold text-blue-950 text-[11px] mb-1.5 flex items-center gap-1.5">
                <span className="text-blue-700">📘</span>
                <span>For MSBTE Programs – Convert Marks into grades as follows:</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div className="bg-blue-50/70 border border-blue-200 rounded p-1.5 text-center">
                  <div className="font-bold text-blue-950">(O + A)</div>
                  <div className="text-slate-800 font-semibold text-[10.5px] mt-0.5">&gt; 75%</div>
                  <div className="text-slate-500 text-[9.5px]">Equivalent to &gt; 7.5</div>
                </div>
                <div className="bg-blue-50/70 border border-blue-200 rounded p-1.5 text-center">
                  <div className="font-bold text-blue-950">&lsquo;B&rsquo;</div>
                  <div className="text-slate-800 font-semibold text-[10.5px] mt-0.5">&gt; 64% – 74%</div>
                  <div className="text-slate-500 text-[9.5px]">Equivalent to &gt; 6.4 to 7.4</div>
                </div>
                <div className="bg-blue-50/70 border border-blue-200 rounded p-1.5 text-center">
                  <div className="font-bold text-blue-950">&lsquo;C&rsquo;</div>
                  <div className="text-slate-800 font-semibold text-[10.5px] mt-0.5">&gt; 40% – 59%</div>
                  <div className="text-slate-500 text-[9.5px]">Equivalent to &gt; 4.0 to 5.9</div>
                </div>
                <div className="bg-rose-50/70 border border-rose-200 rounded p-1.5 text-center">
                  <div className="font-bold text-rose-950">&lsquo;F&rsquo;</div>
                  <div className="text-rose-800 font-semibold text-[10.5px] mt-0.5">&lt; 40%</div>
                  <div className="text-rose-600 text-[9.5px]">Equivalent to &lt; 4.0</div>
                </div>
              </div>
            </div>
          </div>

          {/* Table Container - styled identical to other tables (A1, A2, A3, A4, A5) */}
          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE A6
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[1280px]">
              <thead>
                {/* Level 1 Header */}
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th rowSpan={2} className="p-2 border-r border-blue-200 w-10">Sr<br/>No</th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 min-w-[130px]">Sem</th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 min-w-[110px]">Class</th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 min-w-[130px]">Course</th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 w-16">No of<br/>Students<br/>Appeared</th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 w-20">Current<br/>year result<br/>in % in the<br/>course</th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 w-24">Average<br/>% of last<br/>three years<br/>results in<br/>the course</th>
                  <th colSpan={6} className="p-1.5 border-r border-blue-200 bg-blue-50/40">
                    No of Students obtained<br/>Grades*
                    <span className="block text-[9.5px] font-normal text-slate-600 mt-0.5">
                      MSBTE: (O+A)&gt;75% • &lsquo;B&rsquo;&gt;64–74% • &lsquo;C&rsquo;&gt;40–59% • &lsquo;F&rsquo;&lt;40%
                    </span>
                  </th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 w-24">
                    Performance<br/>Index (PI)<br/>
                    <span className="text-[10px] font-normal text-slate-600">(Weighted Avg Score)</span>
                  </th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 w-20">
                    Score<br/>Claimed<br/>by Faculty
                  </th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 w-16">
                    Rise /<br/>Fall<br/>in %
                  </th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 w-20">
                    Marks<br/>due to<br/>Rise/ Fall
                  </th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 w-20 bg-blue-50/60 font-black">
                    Total<br/>Marks<br/>claimed<br/>by Faculty
                  </th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 w-20">
                    Marks by<br/>Reporting<br/>Officer
                  </th>
                  <th rowSpan={2} className="p-2 border-r border-blue-200 w-20">
                    Marks by<br/>Reviewing<br/>Officer
                  </th>
                  <th rowSpan={2} className="p-2 w-10"></th>
                </tr>

                {/* Level 2 Header: Grades Sub-columns */}
                <tr className="border-b border-blue-200 bg-blue-50/30 text-blue-900 font-bold text-center text-[11px]">
                  <th className="p-1 border-r border-blue-200 w-9">O</th>
                  <th className="p-1 border-r border-blue-200 w-9">A</th>
                  <th className="p-1 border-r border-blue-200 w-9">B</th>
                  <th className="p-1 border-r border-blue-200 w-9">C</th>
                  <th className="p-1 border-r border-blue-200 w-9">D</th>
                  <th className="p-1 border-r border-blue-200 w-9">F</th>
                </tr>

                {/* Level 3 Header: Letters & Formulas Row */}
                <tr className="border-b border-blue-200 bg-blue-50/40 text-blue-900 font-bold text-center text-[11px]">
                  <th className="p-1 border-r border-blue-200">A</th>
                  <th className="p-1 border-r border-blue-200">B</th>
                  <th className="p-1 border-r border-blue-200">C</th>
                  <th className="p-1 border-r border-blue-200">D</th>
                  <th className="p-1 border-r border-blue-200">E</th>
                  <th className="p-1 border-r border-blue-200">F</th>
                  <th className="p-1 border-r border-blue-200">G</th>
                  <th colSpan={6} className="p-1 border-r border-blue-200 tracking-wider">H</th>
                  <th className="p-1 border-r border-blue-200">I</th>
                  <th className="p-1 border-r border-blue-200">J</th>
                  <th className="p-1 border-r border-blue-200 text-[10px]">K = F - G</th>
                  <th className="p-1 border-r border-blue-200">L</th>
                  <th className="p-1 border-r border-blue-200 text-[10px] bg-blue-100/60 font-black">M = J + L</th>
                  <th className="p-1 border-r border-blue-200">N</th>
                  <th className="p-1 border-r border-blue-200">O</th>
                  <th className="p-1"></th>
                </tr>
              </thead>
              <tbody>
                {rowsA6.map((r) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20 transition-colors">
                    {/* A: Sr No */}
                    <td className="p-1.5 text-center border-r border-blue-200 font-bold text-blue-900 bg-slate-50/30">
                      {r.srNo}
                    </td>

                    {/* B: Sem Dropdown matching image_a12f9469.png */}
                    <td className="p-1.5 border-r border-blue-200">
                      <select
                        value={r.sem}
                        onChange={(e) => updateRowA6(r.id, 'sem', e.target.value)}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      >
                        <option value="Sem I of 1st AY">Sem I of 1st AY</option>
                        <option value="Sem II of 1st AY">Sem II of 1st AY</option>
                        <option value="Sem I of 2nd AY">Sem I of 2nd AY</option>
                        <option value="Sem II of 2nd AY">Sem II of 2nd AY</option>
                      </select>
                    </td>

                    {/* C: Class Dropdown */}
                    <td className="p-1.5 border-r border-blue-200">
                      <select
                        value={r.classVal}
                        onChange={(e) => updateRowA6(r.id, 'classVal', e.target.value)}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      >
                        <option value="">Select Class</option>
                        <option value="SE(Ai & DS)">SE(Ai & DS)</option>
                        <option value="TE(Ai & DS)">TE(Ai & DS)</option>
                        <option value="BE(Ai & DS)">BE(Ai & DS)</option>
                      </select>
                    </td>

                    {/* D: Course */}
                    <td className="p-1.5 border-r border-blue-200 font-medium">
                      <input
                        type="text"
                        value={r.course}
                        placeholder="Subject Name / Code"
                        onChange={(e) => updateRowA6(r.id, 'course', e.target.value)}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </td>

                    {/* E: No of Students Appeared */}
                    <td className="p-1 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.appeared}
                        placeholder="0"
                        onChange={(e) => updateRowA6(r.id, 'appeared', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-14 px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </td>

                    {/* F: Current year result in % */}
                    <td className="p-1 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.1"
                        value={r.currentResult}
                        placeholder="%"
                        onChange={(e) => updateRowA6(r.id, 'currentResult', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-14 px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </td>

                    {/* G: Average % of last three years results */}
                    <td className="p-1 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.1"
                        value={r.avgResult}
                        placeholder="%"
                        onChange={(e) => updateRowA6(r.id, 'avgResult', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-14 px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        title="Average % of last 3 years. Leave blank or 0 for new subjects."
                      />
                    </td>

                    {/* H Sub-columns: Grades (O, A, B, C, D, F) */}
                    <td className="p-0.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.o}
                        placeholder="0"
                        onChange={(e) => updateRowA6(r.id, 'o', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-9 px-0.5 py-1 bg-white border border-blue-200 rounded text-center text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        title="Grade O"
                      />
                    </td>
                    <td className="p-0.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.a}
                        placeholder="0"
                        onChange={(e) => updateRowA6(r.id, 'a', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-9 px-0.5 py-1 bg-white border border-blue-200 rounded text-center text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        title="Grade A"
                      />
                    </td>
                    <td className="p-0.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.b}
                        placeholder="0"
                        onChange={(e) => updateRowA6(r.id, 'b', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-9 px-0.5 py-1 bg-white border border-blue-200 rounded text-center text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        title="Grade B"
                      />
                    </td>
                    <td className="p-0.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.c}
                        placeholder="0"
                        onChange={(e) => updateRowA6(r.id, 'c', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-9 px-0.5 py-1 bg-white border border-blue-200 rounded text-center text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        title="Grade C"
                      />
                    </td>
                    <td className="p-0.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.d}
                        placeholder="0"
                        onChange={(e) => updateRowA6(r.id, 'd', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-9 px-0.5 py-1 bg-white border border-blue-200 rounded text-center text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        title="Grade D"
                      />
                    </td>
                    <td className="p-0.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.f}
                        placeholder="0"
                        onChange={(e) => updateRowA6(r.id, 'f', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-9 px-0.5 py-1 bg-white border border-blue-200 rounded text-center text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        title="Grade F"
                      />
                    </td>

                    {/* I: Performance Index (PI) */}
                    <td className="p-1 border-r border-blue-200 text-center font-bold text-blue-900">
                      <input
                        type="number"
                        step="0.001"
                        value={r.pi}
                        placeholder="0.00"
                        onChange={(e) => updateRowA6(r.id, 'pi', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-14 px-1 py-1 bg-blue-50/50 border border-blue-200 rounded text-center font-bold text-blue-900 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        title="I = {1.0*(O+A) + 0.8*B + 0.6*C + 0.4*D + 0.0*F} / Col E"
                      />
                    </td>

                    {/* J: Score Claimed by Faculty */}
                    <td className="p-1 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.1"
                        value={r.scoreClaimed}
                        placeholder="0"
                        onChange={(e) => updateRowA6(r.id, 'scoreClaimed', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-14 px-1 py-1 bg-white border border-blue-200 rounded text-center font-bold text-blue-900 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        title="J = I * Max Marks assigned at Table A6 for Cadre"
                      />
                    </td>

                    {/* K: Rise / Fall in % (K = F - G) */}
                    <td className="p-1 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.1"
                        value={r.riseFallPct}
                        placeholder="K=F-G"
                        onChange={(e) => updateRowA6(r.id, 'riseFallPct', e.target.value === '' ? '' : Number(e.target.value))}
                        className={`w-14 px-1 py-1 bg-white border border-blue-200 rounded text-center font-bold text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                          Number(r.riseFallPct) > 0
                            ? 'text-emerald-700'
                            : Number(r.riseFallPct) < 0
                            ? 'text-rose-700'
                            : 'text-slate-700'
                        }`}
                        title="K = F - G (Auto-calculated: Current Result % minus 3-Yr Avg %)"
                      />
                    </td>

                    {/* L: Marks due to Rise/Fall */}
                    <td className="p-1 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.5"
                        value={r.marksRiseFall}
                        placeholder="0"
                        onChange={(e) => updateRowA6(r.id, 'marksRiseFall', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-14 px-1 py-1 bg-white border border-blue-200 rounded text-center font-semibold text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        title="Marks due to Rise/Fall: >=5% (±2.5M), 4% (±2M), 3% (±1.5M), 2% (±1M), 1% (±0.5M)"
                      />
                    </td>

                    {/* M: Total Marks claimed by Faculty (M = J + L) */}
                    <td className="p-1 border-r border-blue-200 text-center bg-blue-50/20">
                      <input
                        type="number"
                        step="0.1"
                        value={r.totalClaimed}
                        placeholder="M=J+L"
                        onChange={(e) => updateRowA6(r.id, 'totalClaimed', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-14 px-1 py-1 bg-white border border-blue-300 rounded text-center font-black text-blue-900 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                        title="Total Marks Claimed (M = J + L)"
                      />
                    </td>

                    {/* N: Marks by Reporting Officer */}
                    <td className="p-1 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.5"
                        value={r.ro}
                        placeholder="RO"
                        onChange={(e) => updateRowA6(r.id, 'ro', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-14 px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </td>

                    {/* O: Marks by Reviewing Officer */}
                    <td className="p-1 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        step="0.5"
                        value={r.rev}
                        placeholder="Rev"
                        onChange={(e) => updateRowA6(r.id, 'rev', e.target.value === '' ? '' : Number(e.target.value))}
                        className="w-14 px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </td>

                    {/* Actions */}
                    <td className="p-1 text-center">
                      <button
                        type="button"
                        onClick={() => setRowsA6((prev) => prev.filter((item) => item.id !== r.id))}
                        className="text-rose-500 hover:text-rose-700 cursor-pointer p-1 rounded hover:bg-rose-50 transition"
                        title="Delete Row"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

              {/* Summary Row */}
              <tfoot>
                <tr className="border-t-2 border-blue-300 bg-blue-50/40 font-bold text-blue-900">
                  <td
                    colSpan={17}
                    className="p-2.5 text-right font-bold text-xs text-blue-900 uppercase tracking-wide border-r border-blue-200"
                  >
                    Average of Weighted Score at Column M
                  </td>
                  <td className="p-2 text-center font-black text-xs text-blue-950 bg-blue-50/80 border-r border-blue-200">
                    {avgM_A6}
                  </td>
                  <td className="p-2 text-center font-bold text-xs text-blue-900 border-r border-blue-200">
                    {avgRO_A6}
                  </td>
                  <td className="p-2 text-center font-bold text-xs text-blue-900 border-r border-blue-200">
                    {avgRev_A6}
                  </td>
                  <td className="p-1 text-center">
                    <button
                      type="button"
                      onClick={addRowA6}
                      className="p-1 text-blue-600 hover:text-blue-800 rounded hover:bg-blue-100 transition cursor-pointer"
                      title="Add New Row"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              </tfoot>
            </table>

            {/* Remarks Section inside the table card matching standard format */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-blue-200 border-t border-blue-200 bg-white">
              <div className="p-3.5 space-y-2">
                <label className="block text-xs font-bold text-blue-900">
                  Remarks of Reporting Officer (if any):
                </label>
                <textarea
                  rows={3}
                  value={remarks.a6.ro}
                  placeholder="Enter remarks from reporting officer regarding result analysis..."
                  onChange={(e) => updateRemark('a6', 'ro', e.target.value)}
                  className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-xs font-semibold text-slate-600 whitespace-nowrap">Name</span>
                  <input
                    type="text"
                    value={remarks.a6.roName}
                    placeholder="Reporting Officer name"
                    onChange={(e) => updateRemark('a6', 'roName', e.target.value)}
                    className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                  />
                </div>
              </div>

              <div className="p-3.5 space-y-2">
                <label className="block text-xs font-bold text-blue-900">
                  Remarks of Reviewing Officer (if any):
                </label>
                <textarea
                  rows={3}
                  value={remarks.a6.rev}
                  placeholder="Enter remarks from reviewing officer regarding result analysis..."
                  onChange={(e) => updateRemark('a6', 'rev', e.target.value)}
                  className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-xs font-semibold text-slate-600 whitespace-nowrap">Name</span>
                  <input
                    type="text"
                    value={remarks.a6.revName}
                    placeholder="Reviewing Officer name"
                    onChange={(e) => updateRemark('a6', 'revName', e.target.value)}
                    className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Average Box & Add Row matching Tables A1 - A5 */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-3 text-xs font-bold text-blue-900">
              <span>Average of Weighted Score at Column M:</span>
              <div className="px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-950 font-black">
                {avgM_A6} / {maxMarksA.A6}
              </div>
              <span className="text-slate-500 font-medium text-xs">| RO: {avgRO_A6}</span>
              <span className="text-slate-500 font-medium text-xs">| Rev: {avgRev_A6}</span>
            </div>
            <button
              type="button"
              onClick={addRowA6}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Row</span>
            </button>
          </div>

          {/* Footer Notes */}
          <div className="text-[11px] text-slate-500 italic space-y-0.5">
            <p>
              <strong>Notes:</strong> Add more rows, if subjects are more than the rows given here.
            </p>
            <p>
              *Column H in Table A6 (For MSBTE Programs – Convert Marks into grades as follows): (O+ A) is &gt;75% is equivalent to &gt;7.5 • &lsquo;B&rsquo; &gt;64%–74% is equivalent to &gt;6.4 to 7.4 • &lsquo;C&rsquo; &gt;40%–59% is equivalent to &gt;4.0 to 5.9 • &lsquo;F&rsquo; is equivalent to &lt;40% is &lt;4.0.
            </p>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      {/* Bottom Actions Bar (Matching KRA/KPI Form UI) */}
      <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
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
