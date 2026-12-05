import React, { useState } from 'react';
import { Save, ChevronRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { UserProfile } from '../../../types';

interface SectionIViewProps {
  currentFaculty: UserProfile;
  onSave: () => void;
  onNext: () => void;
}

export const SectionIView: React.FC<SectionIViewProps> = ({
  currentFaculty,
  onSave,
  onNext,
}) => {
  const [formData, setFormData] = useState({
    institute: 'Dr. D. Y. Patil Pratishthan',
    facultyName: currentFaculty.name || '',
    designation: currentFaculty.title || '',
    department: currentFaculty.department || '',
    dob: '',
    doj: currentFaculty.doj || '',
    expDypec: '',
    expOutside: '',
    expIndustry: '',
    academicQual: '',
    specialization: '',
    qualAttained: '',
    certificationsAttained: '',
    submissionDate: new Date().toISOString().split('T')[0],
  });

  const handleChange = (field: string, val: string) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Official DYP Header Card */}
      <div className="bg-white border border-blue-200/90 rounded-xl p-5 text-center shadow-xs">
        <div className="flex items-center justify-center gap-3.5 mb-2">
          <div className="border-2 border-red-600 text-red-600 px-3 py-0.5 font-black text-xl tracking-widest uppercase rounded-xs">
            DYP
          </div>
          <div className="text-left">
            <div className="font-bold text-blue-900 text-sm sm:text-base leading-tight">
              Dr D Y Patil Pratishthan
            </div>
            <div className="text-xs text-blue-700 font-semibold">
              Dr D Y Patil Educational Complex, Akurdi, Pune
            </div>
          </div>
        </div>
        <div className="text-blue-900 font-bold text-base mt-2">
          Faculty Appraisal Form
        </div>
        <div className="text-xs text-slate-600 mt-0.5">
          (Semester-II, A.Y. 20 - and Semester-I, A.Y. 20 - )
        </div>
      </div>

      {/* Section I Banner */}
      <SectionHeader
        title="Section I – Personal Data Sheet"
        subtitle="(To be filled by the faculty and sign with date)"
      />

      {/* Main Two-Column Table */}
      <div className="bg-white border border-blue-200 rounded-xl overflow-hidden shadow-xs">
        <table className="w-full text-xs text-left border-collapse">
          <tbody>
            <tr className="border-b border-blue-200">
              <td className="w-12 p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/20">
                1.
              </td>
              <td className="w-1/3 p-3 font-medium text-blue-950 border-r border-blue-200">
                Name of the Institute
              </td>
              <td className="p-2.5">
                <input
                  type="text"
                  value={formData.institute}
                  onChange={(e) => handleChange('institute', e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-blue-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </td>
            </tr>

            <tr className="border-b border-blue-200">
              <td className="p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/20">
                2.
              </td>
              <td className="p-3 font-medium text-blue-950 border-r border-blue-200">
                Name of the Faculty
              </td>
              <td className="p-2.5">
                <input
                  type="text"
                  value={formData.facultyName}
                  onChange={(e) => handleChange('facultyName', e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-blue-200 rounded-md text-xs font-semibold focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </td>
            </tr>

            <tr className="border-b border-blue-200">
              <td className="p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/20">
                3.
              </td>
              <td className="p-3 font-medium text-blue-950 border-r border-blue-200">
                Current Designation (✓ the relevant)
              </td>
              <td className="p-2.5">
                <select
                  value={formData.designation}
                  onChange={(e) => handleChange('designation', e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-blue-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="">-- Select Designation --</option>
                  <option value="Professor">Professor (P)</option>
                  <option value="Associate Professor">Associate Professor (AssoP)</option>
                  <option value="Senior Lecturer">Senior Lecturer (Sr Lec)</option>
                  <option value="Assistant Professor">Assistant Professor (AP)</option>
                  <option value="Lecturer">Lecturer (Lec)</option>
                </select>
              </td>
            </tr>

            <tr className="border-b border-blue-200">
              <td className="p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/20">
                4.
              </td>
              <td className="p-3 font-medium text-blue-950 border-r border-blue-200">
                Department of working during the period of Appraisal, if applicable
              </td>
              <td className="p-2.5">
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) => handleChange('department', e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-blue-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </td>
            </tr>

            <tr className="border-b border-blue-200">
              <td className="p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/20">
                5.
              </td>
              <td className="p-3 font-medium text-blue-950 border-r border-blue-200">
                Date of Birth (dd/mm/yyyy)
              </td>
              <td className="p-2.5">
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => handleChange('dob', e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-blue-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </td>
            </tr>

            <tr className="border-b border-blue-200">
              <td className="p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/20">
                6.
              </td>
              <td className="p-3 font-medium text-blue-950 border-r border-blue-200">
                Date of Joining current Institute (dd/mm/yyyy)
              </td>
              <td className="p-2.5">
                <input
                  type="date"
                  value={formData.doj}
                  onChange={(e) => handleChange('doj', e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-blue-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </td>
            </tr>

            {/* Experience (Split 3 sub-columns) */}
            <tr className="border-b border-blue-200">
              <td className="p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/20">
                7.
              </td>
              <td className="p-3 font-medium text-blue-950 border-r border-blue-200">
                Teaching/ Industry Exp (In years)
              </td>
              <td className="p-0">
                <div className="grid grid-cols-3 divide-x divide-blue-200">
                  <div className="p-2.5 text-center">
                    <span className="block text-[11px] font-bold text-blue-900 mb-1">
                      In DYPEC/In DYP Pratishthan
                    </span>
                    <input
                      type="text"
                      value={formData.expDypec}
                      onChange={(e) => handleChange('expDypec', e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-blue-200 rounded text-center text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="p-2.5 text-center">
                    <span className="block text-[11px] font-bold text-blue-900 mb-1">
                      Outside DYPEC
                    </span>
                    <input
                      type="text"
                      value={formData.expOutside}
                      onChange={(e) => handleChange('expOutside', e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-blue-200 rounded text-center text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="p-2.5 text-center">
                    <span className="block text-[11px] font-bold text-blue-900 mb-1">
                      Industry
                    </span>
                    <input
                      type="text"
                      value={formData.expIndustry}
                      onChange={(e) => handleChange('expIndustry', e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-blue-200 rounded text-center text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </td>
            </tr>

            <tr className="border-b border-blue-200">
              <td className="p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/20">
                8.
              </td>
              <td className="p-3 font-medium text-blue-950 border-r border-blue-200">
                Academic Qualification(s)
              </td>
              <td className="p-2.5">
                <input
                  type="text"
                  value={formData.academicQual}
                  onChange={(e) => handleChange('academicQual', e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-blue-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </td>
            </tr>

            <tr className="border-b border-blue-200">
              <td className="p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/20">
                9.
              </td>
              <td className="p-3 font-medium text-blue-950 border-r border-blue-200">
                Specialization(s)
              </td>
              <td className="p-2.5">
                <input
                  type="text"
                  value={formData.specialization}
                  onChange={(e) => handleChange('specialization', e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-blue-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </td>
            </tr>

            <tr className="border-b border-blue-200">
              <td className="p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/20">
                10.
              </td>
              <td className="p-3 font-medium text-blue-950 border-r border-blue-200">
                Qualification(s) attained during the current appraisal period
              </td>
              <td className="p-2.5">
                <input
                  type="text"
                  value={formData.qualAttained}
                  onChange={(e) => handleChange('qualAttained', e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-blue-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </td>
            </tr>

            <tr>
              <td className="p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/20">
                11.
              </td>
              <td className="p-3 font-medium text-blue-950 border-r border-blue-200">
                Certification(s) attained during the current appraisal period
              </td>
              <td className="p-2.5">
                <input
                  type="text"
                  value={formData.certificationsAttained}
                  onChange={(e) => handleChange('certificationsAttained', e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-blue-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Date row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-blue-900">Date:</span>
          <input
            type="date"
            value={formData.submissionDate}
            onChange={(e) => handleChange('submissionDate', e.target.value)}
            className="px-3 py-1.5 bg-white border border-blue-200 rounded-md text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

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
