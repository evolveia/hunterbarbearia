import React from 'react';

interface SectionBackdropProps {
  src: string;
  tone?: 'obsidian' | 'graphite' | 'emerald';
  opacityClassName?: string;
}

export const SectionBackdrop: React.FC<SectionBackdropProps> = ({
  src,
  tone = 'obsidian',
  opacityClassName = 'opacity-30',
}) => {
  const edgeColor =
    tone === 'graphite'
      ? 'from-[#141416] via-[#141416]/70 to-[#141416]'
      : tone === 'emerald'
        ? 'from-[#0A0A0A] via-[#0F1B17]/75 to-[#0A0A0A]'
        : 'from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]';

  const sideTint =
    tone === 'graphite'
      ? 'from-[#141416]/90 via-transparent to-[#141416]/90'
      : 'from-[#0A0A0A]/90 via-transparent to-[#0A0A0A]/90';

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover object-center ${opacityClassName}`}
      />
      <div className={`absolute inset-0 bg-gradient-to-b ${edgeColor}`} />
      <div className={`absolute inset-0 bg-gradient-to-r ${sideTint}`} />
    </div>
  );
};
