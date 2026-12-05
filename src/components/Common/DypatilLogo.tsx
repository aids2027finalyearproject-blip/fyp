import React from 'react';

interface DypatilLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textColor?: string;
  rounded?: boolean;
}

export const DypatilLogo: React.FC<DypatilLogoProps> = ({
  className = 'w-10 h-10',
  size,
  showText = false,
  textColor = 'text-white',
  rounded = true,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      {/* Official Dr. D. Y. Patil College of Engineering Akurdi Emblem */}
      <img
        src="/assets/aistudio/logo_dyp_896bbcfc.png"
        alt="Dr. D. Y. Patil College of Engineering, Akurdi"
        className={`w-full h-full object-contain select-none ${
          rounded ? 'rounded-lg' : ''
        } shadow-xs`}
        style={size ? { width: size, height: size } : undefined}
      />

      {showText && (
        <div className="overflow-hidden">
          <div className={`font-black text-xs tracking-tight leading-tight truncate ${textColor}`}>
            Dr. D. Y. Patil COE Akurdi
          </div>
          <div className="text-[10px] text-slate-300 font-medium truncate">
            Pune • CAS System
          </div>
        </div>
      )}
    </div>
  );
};
