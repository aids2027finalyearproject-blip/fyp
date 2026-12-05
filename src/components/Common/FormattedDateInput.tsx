import React, { useRef, useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';

interface FormattedDateInputProps {
  value: string; // Format: "DD/MM/YYYY"
  onChange: (value: string) => void;
  variant?: 'boxed' | 'underline';
  className?: string;
  showTodayButton?: boolean;
}

export const FormattedDateInput: React.FC<FormattedDateInputProps> = ({
  value,
  onChange,
  variant = 'boxed',
  className = '',
  showTodayButton = false,
}) => {
  const dayRef = useRef<HTMLInputElement>(null);
  const monthRef = useRef<HTMLInputElement>(null);
  const yearRef = useRef<HTMLInputElement>(null);

  // Parse incoming value "DD/MM/YYYY" or "DD-MM-YYYY"
  const parseValue = (val: string) => {
    if (!val) return { d: '', m: '', y: '' };
    const parts = val.replace(/[-.]/g, '/').split('/');
    return {
      d: parts[0]?.replace(/\D/g, '').slice(0, 2) || '',
      m: parts[1]?.replace(/\D/g, '').slice(0, 2) || '',
      y: parts[2]?.replace(/\D/g, '').slice(0, 4) || '',
    };
  };

  const [parts, setParts] = useState(parseValue(value));

  // Sync when external value prop changes
  useEffect(() => {
    setParts(parseValue(value));
  }, [value]);

  const emitChange = (d: string, m: string, y: string) => {
    // If all are empty, emit empty string
    if (!d && !m && !y) {
      onChange('');
      return;
    }
    // Format strictly as DD/MM/YYYY
    onChange(`${d}/${m}/${y}`);
  };

  const handleDayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 2);
    setParts((prev) => {
      const next = { ...prev, d: raw };
      emitChange(next.d, next.m, next.y);
      return next;
    });

    if (raw.length === 2) {
      monthRef.current?.focus();
      monthRef.current?.select();
    }
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 2);
    setParts((prev) => {
      const next = { ...prev, m: raw };
      emitChange(next.d, next.m, next.y);
      return next;
    });

    if (raw.length === 2) {
      yearRef.current?.focus();
      yearRef.current?.select();
    }
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 4);
    setParts((prev) => {
      const next = { ...prev, y: raw };
      emitChange(next.d, next.m, next.y);
      return next;
    });
  };

  const handleDayKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowRight' && (e.currentTarget.selectionStart === parts.d.length || parts.d.length === 2)) {
      e.preventDefault();
      monthRef.current?.focus();
    }
  };

  const handleMonthKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && parts.m === '') {
      e.preventDefault();
      dayRef.current?.focus();
    } else if (e.key === 'ArrowLeft' && e.currentTarget.selectionStart === 0) {
      e.preventDefault();
      dayRef.current?.focus();
    } else if (e.key === 'ArrowRight' && (e.currentTarget.selectionStart === parts.m.length || parts.m.length === 2)) {
      e.preventDefault();
      yearRef.current?.focus();
    }
  };

  const handleYearKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && parts.y === '') {
      e.preventDefault();
      monthRef.current?.focus();
    } else if (e.key === 'ArrowLeft' && e.currentTarget.selectionStart === 0) {
      e.preventDefault();
      monthRef.current?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text');
    const digitsOnly = pasted.replace(/\D/g, '');
    let d = '';
    let m = '';
    let y = '';

    if (pasted.includes('/') || pasted.includes('-') || pasted.includes('.')) {
      const split = pasted.replace(/[-.]/g, '/').split('/');
      d = split[0]?.replace(/\D/g, '').slice(0, 2) || '';
      m = split[1]?.replace(/\D/g, '').slice(0, 2) || '';
      y = split[2]?.replace(/\D/g, '').slice(0, 4) || '';
    } else if (digitsOnly.length >= 8) {
      d = digitsOnly.slice(0, 2);
      m = digitsOnly.slice(2, 4);
      y = digitsOnly.slice(4, 8);
    } else {
      d = digitsOnly.slice(0, 2);
    }

    setParts({ d, m, y });
    emitChange(d, m, y);

    if (y.length === 4) {
      yearRef.current?.focus();
    } else if (m.length === 2) {
      yearRef.current?.focus();
    } else if (d.length === 2) {
      monthRef.current?.focus();
    }
  };

  const setToday = () => {
    const now = new Date();
    const d = String(now.getDate()).padStart(2, '0');
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const y = String(now.getFullYear());
    setParts({ d, m, y });
    emitChange(d, m, y);
  };

  if (variant === 'underline') {
    return (
      <div className={`inline-flex items-center gap-1 border-b border-black pb-0.5 ${className}`}>
        <input
          ref={dayRef}
          type="text"
          inputMode="numeric"
          maxLength={2}
          placeholder="DD"
          value={parts.d}
          onChange={handleDayChange}
          onKeyDown={handleDayKeyDown}
          onPaste={handlePaste}
          className="w-6 text-center font-semibold text-xs text-slate-900 focus:outline-none bg-transparent placeholder:text-slate-400"
          title="Day (DD)"
        />
        <span className="text-slate-500 font-bold select-none text-xs">/</span>
        <input
          ref={monthRef}
          type="text"
          inputMode="numeric"
          maxLength={2}
          placeholder="MM"
          value={parts.m}
          onChange={handleMonthChange}
          onKeyDown={handleMonthKeyDown}
          onPaste={handlePaste}
          className="w-6 text-center font-semibold text-xs text-slate-900 focus:outline-none bg-transparent placeholder:text-slate-400"
          title="Month (MM)"
        />
        <span className="text-slate-500 font-bold select-none text-xs">/</span>
        <input
          ref={yearRef}
          type="text"
          inputMode="numeric"
          maxLength={4}
          placeholder="YYYY"
          value={parts.y}
          onChange={handleYearChange}
          onKeyDown={handleYearKeyDown}
          onPaste={handlePaste}
          className="w-10 text-center font-semibold text-xs text-slate-900 focus:outline-none bg-transparent placeholder:text-slate-400"
          title="Year (YYYY)"
        />
        {showTodayButton && (
          <button
            type="button"
            onClick={setToday}
            className="ml-1 px-1.5 py-0.2 bg-slate-100 hover:bg-slate-200 text-[10px] font-bold text-slate-700 rounded transition cursor-pointer"
            title="Set Today's Date"
          >
            Today
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <div className="inline-flex items-center border border-slate-300 rounded-lg bg-white px-2.5 py-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 shadow-2xs transition-all">
        <input
          ref={dayRef}
          type="text"
          inputMode="numeric"
          maxLength={2}
          placeholder="DD"
          value={parts.d}
          onChange={handleDayChange}
          onKeyDown={handleDayKeyDown}
          onPaste={handlePaste}
          className="w-7 text-center font-bold text-xs text-slate-900 focus:outline-none bg-transparent placeholder:text-slate-400"
          title="Day (DD)"
        />
        <span className="text-blue-600 font-black select-none text-xs">/</span>
        <input
          ref={monthRef}
          type="text"
          inputMode="numeric"
          maxLength={2}
          placeholder="MM"
          value={parts.m}
          onChange={handleMonthChange}
          onKeyDown={handleMonthKeyDown}
          onPaste={handlePaste}
          className="w-7 text-center font-bold text-xs text-slate-900 focus:outline-none bg-transparent placeholder:text-slate-400"
          title="Month (MM)"
        />
        <span className="text-blue-600 font-black select-none text-xs">/</span>
        <input
          ref={yearRef}
          type="text"
          inputMode="numeric"
          maxLength={4}
          placeholder="YYYY"
          value={parts.y}
          onChange={handleYearChange}
          onKeyDown={handleYearKeyDown}
          onPaste={handlePaste}
          className="w-11 text-center font-bold text-xs text-slate-900 focus:outline-none bg-transparent placeholder:text-slate-400"
          title="Year (YYYY)"
        />
        <Calendar className="w-3.5 h-3.5 text-slate-400 ml-1 shrink-0 select-none" />
      </div>

      {showTodayButton && (
        <button
          type="button"
          onClick={setToday}
          className="px-2.5 py-2 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-800 border border-slate-300 rounded-lg text-xs font-bold transition cursor-pointer shadow-2xs"
          title="Auto-fill today's date"
        >
          Today
        </button>
      )}

      <span className="text-[11px] text-slate-500 font-medium hidden sm:inline">
        (Format: DD/MM/YYYY)
      </span>
    </div>
  );
};
