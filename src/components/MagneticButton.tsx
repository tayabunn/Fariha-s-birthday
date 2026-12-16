import React, { useRef } from 'react';
import gsap from 'gsap';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  onMouseMove,
  onMouseLeave,
  ...props
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (!btnRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btnRef.current, {
      x: x * 0.22,
      y: y * 0.22,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    if (!btnRef.current) return;

    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.45)',
    });
  };

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-[#FFE7A8] via-[#F7C86A] to-[#EF9B45] text-[#1A1023] shadow-[0_14px_38px_-8px_rgba(247,200,106,0.55)] hover:brightness-105',
    secondary:
      'bg-[#251932] text-[#FDF8F0] border border-[rgba(247,200,106,0.28)] hover:border-[#F7C86A]',
    ghost:
      'bg-transparent text-[#FDF8F0] border border-[rgba(253,248,240,0.16)] hover:bg-[rgba(253,248,240,0.06)]',
  }[variant];

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`btn-magnetic inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-tight cursor-pointer select-none ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
