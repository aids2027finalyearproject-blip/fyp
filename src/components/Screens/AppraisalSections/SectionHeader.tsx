import React from 'react';
import { ListChecks } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="bg-[#EBF3FC] border border-blue-200/80 rounded-xl p-3 sm:p-4 flex items-center gap-3.5 mb-5 shadow-xs">
      <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-sm">
        <ListChecks className="w-5 h-5" />
      </div>
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-blue-900 tracking-tight leading-snug">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs italic text-blue-700 font-medium mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
