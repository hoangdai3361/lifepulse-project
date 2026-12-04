import React from 'react';
import type { ActionIconName } from '../types';

interface ActionLogoProps {
  name: ActionIconName;
  size?: number;
  className?: string;
}

export const ActionLogo: React.FC<ActionLogoProps> = ({
  name,
  size = 44,
  className = '',
}) => {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={`shrink-0 select-none ${className}`}
      aria-hidden="true"
    >
      {renderBadge(name)}
    </svg>
  );
};

function renderBadge(name: ActionIconName): React.ReactNode {
  switch (name) {
    case 'ageUp':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#16A34A" />
          <circle cx="24" cy="24" r="20" fill="#22C55E" />
          <path d="M10 17C13 9 22 5 31 7" stroke="#86EFAC" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.65" />
          {/* Hourglass */}
          <rect x="16" y="12" width="16" height="3" rx="1.5" fill="#FEF08A" />
          <rect x="16" y="33" width="16" height="3" rx="1.5" fill="#FEF08A" />
          <path d="M18 15H30L25 23.5L30 33H18L23 23.5L18 15Z" fill="#FFFFFF" opacity="0.92" />
          <path d="M20.5 29.5H27.5L24 25L20.5 29.5Z" fill="#FACC15" />
          {/* Sparkle */}
          <path d="M36 11L37.2 13.8L40 15L37.2 16.2L36 19L34.8 16.2L32 15L34.8 13.8L36 11Z" fill="#FEF08A" />
        </>
      );

    case 'occupation':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#D97706" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          {/* Briefcase */}
          <rect x="11" y="21" width="26" height="16" rx="3.5" fill="#78350F" />
          <rect x="11" y="21" width="26" height="8" rx="3" fill="#92400E" />
          <path d="M19 21V18.5C19 17.4 19.9 16.5 21 16.5H27C28.1 16.5 29 17.4 29 18.5V21" stroke="#FEF3C7" strokeWidth="2.2" fill="none" />
          <rect x="21.5" y="27" width="5" height="3.5" rx="1" fill="#FDE047" />
          {/* Hard hat accent on corner */}
          <path d="M27 15.5C27 12.2 29.8 10 33 10C36.2 10 39 12.2 39 15.5H27Z" fill="#FDE047" />
          <rect x="25.5" y="15" width="15" height="2.4" rx="1.2" fill="#FEF08A" />
        </>
      );

    case 'education':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" />
          {/* Book base */}
          <path d="M14 28C14 26.5 15.2 25.5 16.8 25.5H31.2C32.8 25.5 34 26.5 34 28V34.5H14V28Z" fill="#DBEAFE" />
          {/* Graduation cap */}
          <polygon points="24,11 39,18 24,25 9,18" fill="#0F172A" />
          <polygon points="24,12.8 36,18 24,23.2 12,18" fill="#1E293B" />
          <path d="M16 21.5V26.5C16 28.2 19.6 29.5 24 29.5C28.4 29.5 32 28.2 32 26.5V21.5L24 25L16 21.5Z" fill="#334155" />
          {/* Gold tassel */}
          <line x1="36" y1="18.5" x2="36" y2="27" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="36" cy="28" r="2.2" fill="#FACC15" />
        </>
      );

    case 'relationships':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#E11D48" />
          <circle cx="24" cy="24" r="20" fill="#F43F5E" />
          {/* Back heart */}
          <path
            d="M28.5 14C26.4 14 24.8 15.2 24 16.6C23.2 15.2 21.6 14 19.5 14C16.2 14 14 16.6 14 19.8C14 24.8 24 31.5 24 31.5C24 31.5 34 24.8 34 19.8C34 16.6 31.8 14 28.5 14Z"
            fill="#FFE4E6"
            transform="translate(-3.5, -1) scale(0.9)"
          />
          {/* Front heart */}
          <path
            d="M28.5 16C26.7 16 25.3 17 24.5 18.2C23.7 17 22.3 16 20.5 16C17.6 16 15.5 18.3 15.5 21.2C15.5 26 24.5 32.5 24.5 32.5C24.5 32.5 33.5 26 33.5 21.2C33.5 18.3 31.4 16 28.5 16Z"
            fill="#FFFFFF"
            transform="translate(4, 3)"
          />
          <circle cx="21" cy="21" r="1.4" fill="#FDA4AF" />
        </>
      );

    case 'assets':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" />
          {/* House */}
          <polygon points="22,12 10,22 34,22" fill="#FFFFFF" />
          <rect x="13" y="22" width="18" height="13" rx="1.5" fill="#CCFBF1" />
          <rect x="19" y="26" width="6" height="9" rx="1" fill="#0F766E" />
          {/* Golden key */}
          <circle cx="33.5" cy="26.5" r="4.2" fill="#FACC15" stroke="#713F12" strokeWidth="1.2" />
          <circle cx="33.5" cy="26.5" r="1.4" fill="#0F766E" />
          <path d="M33.5 30.7V38.5H36.5M33.5 35.5H36" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );

    case 'activities':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#6D28D9" />
          <circle cx="24" cy="24" r="20" fill="#7C3AED" />
          {/* Die */}
          <rect x="11" y="17" width="16" height="16" rx="3.5" fill="#FFFFFF" transform="rotate(-8 19 25)" />
          <circle cx="15" cy="21" r="1.6" fill="#6D28D9" />
          <circle cx="22" cy="21" r="1.6" fill="#6D28D9" />
          <circle cx="19" cy="25" r="1.6" fill="#6D28D9" />
          <circle cx="16" cy="29" r="1.6" fill="#6D28D9" />
          <circle cx="23" cy="28.5" r="1.6" fill="#6D28D9" />
          {/* Lightning bolt */}
          <polygon points="32,10 25,23 30.5,23 28,36 38,20 32.2,20" fill="#FDE047" stroke="#5B21B6" strokeWidth="1.2" strokeLinejoin="round" />
        </>
      );

    case 'healthMind':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#059669" />
          <circle cx="24" cy="24" r="20" fill="#10B981" />
          {/* Medical cross */}
          <rect x="20" y="11" width="8" height="26" rx="2.5" fill="#FFFFFF" />
          <rect x="11" y="20" width="26" height="8" rx="2.5" fill="#FFFFFF" />
          {/* Crimson pulse */}
          <path d="M12 24H18L21 17L25 31L28.5 22L31 24H36" stroke="#E11D48" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case 'gym':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#EA580C" />
          <circle cx="24" cy="24" r="20" fill="#F97316" />
          <rect x="13" y="22.2" width="22" height="3.6" rx="1.8" fill="#FEF3C7" />
          <rect x="10" y="16" width="4.5" height="16" rx="2" fill="#1E293B" />
          <rect x="14.8" y="18.5" width="3" height="11" rx="1.2" fill="#334155" />
          <rect x="33.5" y="16" width="4.5" height="16" rx="2" fill="#1E293B" />
          <rect x="30.2" y="18.5" width="3" height="11" rx="1.2" fill="#334155" />
        </>
      );

    case 'library':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0284C7" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" />
          <rect x="12" y="14" width="11" height="20" rx="2" fill="#FFFFFF" />
          <rect x="25" y="14" width="11" height="20" rx="2" fill="#E0F2FE" />
          <line x1="24" y1="14" x2="24" y2="34" stroke="#0369A1" strokeWidth="2" />
          <line x1="15" y1="19" x2="20" y2="19" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <line x1="15" y1="24" x2="20" y2="24" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="19" x2="33" y2="19" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="24" x2="33" y2="24" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'meditate':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4F46E5" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" />
          {/* Lotus petals */}
          <path d="M24 12C27 17 28 22 24 27C20 22 21 17 24 12Z" fill="#FEF08A" />
          <path d="M14 20C18 19 22 22 23 28C17 27 14 24 14 20Z" fill="#C7D2FE" />
          <path d="M34 20C30 19 26 22 25 28C31 27 34 24 34 20Z" fill="#C7D2FE" />
          <path d="M12 31C16 29 20 30 24 33C28 30 32 29 36 31C32 35 16 35 12 31Z" fill="#FFFFFF" />
        </>
      );

    case 'doctor':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#DC2626" />
          <circle cx="24" cy="24" r="20" fill="#EF4444" />
          <circle cx="24" cy="24" r="13" fill="#FFFFFF" />
          <rect x="21.5" y="15" width="5" height="18" rx="1.5" fill="#DC2626" />
          <rect x="15" y="21.5" width="18" height="5" rx="1.5" fill="#DC2626" />
        </>
      );

    case 'surgery':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#DB2777" />
          <circle cx="24" cy="24" r="20" fill="#EC4899" />
          <path d="M24 11L26.5 19.5L35 22L26.5 24.5L24 33L21.5 24.5L13 22L21.5 19.5L24 11Z" fill="#FFFFFF" />
          <circle cx="34" cy="14" r="2.5" fill="#FDE047" />
          <circle cx="14" cy="32" r="2" fill="#FBCFE8" />
        </>
      );

    case 'nightlife':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7E22CE" />
          <circle cx="24" cy="24" r="20" fill="#9333EA" />
          {/* Disco ball */}
          <circle cx="24" cy="25" r="10.5" fill="#E9D5FF" />
          <line x1="24" y1="8" x2="24" y2="14.5" stroke="#FDE047" strokeWidth="2" />
          <path d="M14 25H34M24 14.5V35.5M16.5 18.5H31.5M16.5 31.5H31.5" stroke="#7E22CE" strokeWidth="1.4" />
          <circle cx="13" cy="13" r="2" fill="#FDE047" />
          <circle cx="35" cy="15" r="1.6" fill="#F472B6" />
        </>
      );

    case 'vacation':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0284C7" />
          <circle cx="24" cy="24" r="20" fill="#38BDF8" />
          <circle cx="32" cy="15" r="4.5" fill="#FACC15" />
          <path d="M10 31C14 27 20 27 24 31C28 27 34 27 38 31V37H10V31Z" fill="#0369A1" />
          <path d="M22 31C22 25 23 20 20 16" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M20 16C15 15 12 18 11 20C15 19 18 18 20 16Z" fill="#16A34A" />
          <path d="M20 16C24 14 27 16 28 19C24 18 22 17 20 16Z" fill="#22C55E" />
        </>
      );

    case 'lottery':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#CA8A04" />
          <circle cx="24" cy="24" r="20" fill="#EAB308" />
          <rect x="11" y="16" width="26" height="16" rx="3" fill="#FFFFFF" />
          <circle cx="18" cy="24" r="3" fill="#EF4444" />
          <circle cx="24" cy="24" r="3" fill="#22C55E" />
          <circle cx="30" cy="24" r="3" fill="#3B82F6" />
          <text x="18" y="25.5" textAnchor="middle" fontSize="4.5" fill="#FFF" fontWeight="bold">7</text>
          <text x="24" y="25.5" textAnchor="middle" fontSize="4.5" fill="#FFF" fontWeight="bold">7</text>
          <text x="30" y="25.5" textAnchor="middle" fontSize="4.5" fill="#FFF" fontWeight="bold">7</text>
        </>
      );

    case 'casino':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" />
          {/* Two playing cards */}
          <rect x="12" y="15" width="14" height="19" rx="2.5" fill="#F8FAFC" transform="rotate(-10 19 24)" />
          <rect x="22" y="14" width="14" height="19" rx="2.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" transform="rotate(8 29 23)" />
          <path d="M29 19L32 23.5L29 28L26 23.5Z" fill="#DC2626" />
          <circle cx="17" cy="23" r="2.2" fill="#0F172A" />
        </>
      );

    case 'crime':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#334155" />
          <circle cx="24" cy="24" r="20" fill="#1E293B" />
          {/* Mask */}
          <path d="M11 22C14 18 20 19 24 21C28 19 34 18 37 22C36 28 31 29 27 26.5C25 25.5 23 25.5 21 26.5C17 29 12 28 11 22Z" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.4" />
          <ellipse cx="18" cy="23" rx="2.5" ry="1.6" fill="#FFFFFF" />
          <ellipse cx="30" cy="23" rx="2.5" ry="1.6" fill="#FFFFFF" />
          <circle cx="35" cy="14" r="3" fill="#EF4444" />
        </>
      );

    case 'realestate':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#047857" />
          <circle cx="24" cy="24" r="20" fill="#10B981" />
          <polygon points="24,11 10,23 38,23" fill="#FFFFFF" />
          <rect x="14" y="23" width="20" height="14" rx="1.5" fill="#D1FAE5" />
          <rect x="21" y="28" width="6" height="9" fill="#065F46" />
          <rect x="16" y="25" width="3.5" height="3.5" fill="#FACC15" />
          <rect x="28.5" y="25" width="3.5" height="3.5" fill="#FACC15" />
        </>
      );

    case 'vehicles':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" />
          <path d="M13 24L16.5 17H31.5L35 24H37V30H11V24H13Z" fill="#FFFFFF" />
          <rect x="17" y="18.5" width="14" height="4.5" rx="1" fill="#BAE6FD" />
          <circle cx="16.5" cy="31" r="3.5" fill="#0F172A" />
          <circle cx="16.5" cy="31" r="1.4" fill="#CBD5E1" />
          <circle cx="31.5" cy="31" r="3.5" fill="#0F172A" />
          <circle cx="31.5" cy="31" r="1.4" fill="#CBD5E1" />
        </>
      );

    case 'investments':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#15803D" />
          <circle cx="24" cy="24" r="20" fill="#22C55E" />
          <rect x="13" y="27" width="4.5" height="8" rx="1" fill="#DCFCE7" />
          <rect x="21" y="21" width="4.5" height="14" rx="1" fill="#DCFCE7" />
          <rect x="29" y="15" width="4.5" height="20" rx="1" fill="#FEF08A" />
          <path d="M12 22L20 17L26 19L35 11" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <polygon points="35,11 30,11.5 34.5,16" fill="#FFFFFF" />
        </>
      );

    case 'partTime':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          {/* Coffee cup */}
          <rect x="15" y="19" width="16" height="14" rx="3" fill="#FFFFFF" />
          <path d="M31 21H34C35.5 21 36.5 22 36.5 23.5C36.5 25 35.5 26 34 26H31" stroke="#FFFFFF" strokeWidth="2.4" fill="none" />
          <path d="M19 14C19 12 21 12 21 14M24 13C24 11 26 11 26 13" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" fill="none" />
          <rect x="17" y="22" width="12" height="5" rx="1" fill="#78350F" />
        </>
      );

    case 'promote':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#16A34A" />
          <circle cx="24" cy="24" r="20" fill="#22C55E" />
          <polygon points="24,10 35,23 28.5,23 28.5,36 19.5,36 19.5,23 13,23" fill="#FFFFFF" />
          <circle cx="35" cy="14" r="2.5" fill="#FEF08A" />
        </>
      );

    case 'retire':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0D9488" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" />
          <circle cx="24" cy="22" r="7" fill="#FDE047" />
          <path d="M10 31H38" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M14 35H34" stroke="#CCFBF1" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'graveyard':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#475569" />
          <circle cx="24" cy="24" r="20" fill="#64748B" />
          <path d="M15 36V21C15 16 19 12 24 12C29 12 33 16 33 21V36H15Z" fill="#E2E8F0" />
          <rect x="12" y="34" width="24" height="4" rx="1.5" fill="#334155" />
          <line x1="20" y1="21" x2="28" y2="21" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="20" y1="25.5" x2="28" y2="25.5" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'newLife':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#2563EB" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" />
          <path d="M24 11L27 20L36 23L27 26L24 35L21 26L12 23L21 20L24 11Z" fill="#FEF08A" />
        </>
      );

    case 'prison':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#334155" />
          <circle cx="24" cy="24" r="20" fill="#475569" />
          <rect x="12" y="13" width="24" height="22" rx="2" fill="#0F172A" />
          <line x1="17" y1="13" x2="17" y2="35" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="24" y1="13" x2="24" y2="35" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="31" y1="13" x2="31" y2="35" stroke="#CBD5E1" strokeWidth="2.5" />
        </>
      );

    case 'pet':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#D97706" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          <circle cx="15" cy="19" r="3" fill="#FFFFFF" />
          <circle cx="21" cy="14" r="3" fill="#FFFFFF" />
          <circle cx="27" cy="14" r="3" fill="#FFFFFF" />
          <circle cx="33" cy="19" r="3" fill="#FFFFFF" />
          <path d="M17 28C17 24 20 21 24 21C28 21 31 24 31 28C31 32 28 34 24 34C20 34 17 32 17 28Z" fill="#FFFFFF" />
        </>
      );

    case 'baby':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#EC4899" />
          <circle cx="24" cy="24" r="20" fill="#F472B6" />
          <circle cx="24" cy="23" r="9.5" fill="#FEF3C7" />
          <circle cx="20.5" cy="22" r="1.4" fill="#1E293B" />
          <circle cx="27.5" cy="22" r="1.4" fill="#1E293B" />
          <path d="M21 26.5C22.5 28 25.5 28 27 26.5" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M22 14C23 11 26 11 26 14" stroke="#78350F" strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      );

    case 'ring':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0EA5E9" />
          <circle cx="24" cy="24" r="20" fill="#38BDF8" />
          <circle cx="24" cy="27" r="8" fill="none" stroke="#FACC15" strokeWidth="3.5" />
          <polygon points="24,10 29,15 24,19 19,15" fill="#FFFFFF" />
        </>
      );

    case 'gift':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#E11D48" />
          <circle cx="24" cy="24" r="20" fill="#FB7185" />
          <rect x="13" y="19" width="22" height="16" rx="2" fill="#FFFFFF" />
          <rect x="12" y="16" width="24" height="5" rx="1.5" fill="#FFE4E6" />
          <rect x="22" y="16" width="4" height="19" fill="#FACC15" />
        </>
      );

    case 'talk':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#2563EB" />
          <circle cx="24" cy="24" r="20" fill="#60A5FA" />
          <rect x="12" y="15" width="24" height="16" rx="5" fill="#FFFFFF" />
          <polygon points="18,31 15,36 23,31" fill="#FFFFFF" />
          <circle cx="19" cy="23" r="1.6" fill="#2563EB" />
          <circle cx="24" cy="23" r="1.6" fill="#2563EB" />
          <circle cx="29" cy="23" r="1.6" fill="#2563EB" />
        </>
      );

    case 'lixi':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B91C1C" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" />
          {/* Red & Gold Tết Lucky Money Envelope */}
          <rect x="14" y="11" width="20" height="26" rx="3" fill="#991B1B" stroke="#FACC15" strokeWidth="1.6" />
          <path d="M14 14L24 22L34 14" fill="#EF4444" stroke="#FDE047" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="5" fill="#FACC15" />
          <rect x="22.3" y="22.3" width="3.4" height="3.4" rx="0.5" fill="#B91C1C" />
          <circle cx="36" cy="12" r="1.8" fill="#FEF08A" />
          <circle cx="11" cy="33" r="1.5" fill="#FEF08A" />
        </>
      );

    case 'rentToggle':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          {/* Lease contract */}
          <rect x="12" y="12" width="16" height="22" rx="2.5" fill="#FFFBEB" />
          <line x1="15.5" y1="17" x2="24.5" y2="17" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
          <line x1="15.5" y1="21.5" x2="24.5" y2="21.5" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <line x1="15.5" y1="26" x2="21.5" y2="26" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          {/* Gold key */}
          <circle cx="32" cy="22" r="5" fill="#FDE047" stroke="#78350F" strokeWidth="1.4" />
          <circle cx="32" cy="22" r="1.8" fill="#78350F" />
          <path d="M32 27V37H35.5M32 33.5H35" stroke="#FDE047" strokeWidth="2.8" strokeLinecap="round" />
        </>
      );

    case 'renovate':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0284C7" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" />
          {/* Paint roller */}
          <rect x="13" y="13" width="18" height="7.5" rx="2.5" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M31 16.8H34.5V22.5L24 25.5V36" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="21.5" y="30" width="5" height="8" rx="2" fill="#0F172A" />
          <circle cx="13" cy="28" r="2" fill="#34D399" />
          <circle cx="35" cy="11" r="1.8" fill="#FEF08A" />
        </>
      );

    case 'sellProperty':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#065F46" />
          <circle cx="24" cy="24" r="20" fill="#10B981" />
          {/* House */}
          <polygon points="21,12 10,22 32,22" fill="#FFFFFF" />
          <rect x="13" y="22" width="16" height="13" rx="1.5" fill="#D1FAE5" />
          {/* Dollar Coin */}
          <circle cx="32.5" cy="29.5" r="7.5" fill="#FACC15" stroke="#065F46" strokeWidth="1.4" />
          <text x="32.5" y="32.5" textAnchor="middle" fontSize="9.5" fill="#065F46" fontWeight="bold">$</text>
        </>
      );

    case 'studyHarder':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" />
          <rect x="13" y="13" width="16" height="22" rx="2.5" fill="#FFFFFF" />
          <line x1="17" y1="18" x2="25" y2="18" stroke="#93C5FD" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="17" y1="23" x2="25" y2="23" stroke="#93C5FD" strokeWidth="2.2" strokeLinecap="round" />
          {/* Pencil */}
          <path d="M27 33L35 16L38.5 17.8L30.5 34.8L26.5 36.2L27 33Z" fill="#FACC15" stroke="#1E3A8A" strokeWidth="1" />
        </>
      );

    case 'schoolClub':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7E22CE" />
          <circle cx="24" cy="24" r="20" fill="#A855F7" />
          {/* Trophy */}
          <path d="M16 14H32V20C32 24.4 28.4 28 24 28C19.6 28 16 24.4 16 20V14Z" fill="#FACC15" />
          <path d="M16 16H12.5C12.5 20 14 22 16 22M32 16H35.5C35.5 20 34 22 32 22" stroke="#FDE047" strokeWidth="2.2" fill="none" />
          <rect x="22" y="28" width="4" height="5" fill="#FACC15" />
          <rect x="18" y="33" width="12" height="3" rx="1.5" fill="#FFFFFF" />
          <circle cx="14" cy="11" r="1.6" fill="#FEF08A" />
          <circle cx="35" cy="11" r="1.6" fill="#FEF08A" />
        </>
      );

    case 'skipClass':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#EA580C" />
          <circle cx="24" cy="24" r="20" fill="#FB923C" />
          {/* Paper airplane */}
          <polygon points="36,13 11,22 21,26 25,35" fill="#FFFFFF" />
          <polygon points="36,13 21,26 23,31" fill="#FED7AA" />
          <path d="M11 33C13 31 15 31 17 33" stroke="#FFF7ED" strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      );

    case 'tuitionHelp':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" />
          <rect x="11" y="18" width="26" height="17" rx="3.5" fill="#78350F" />
          <rect x="25" y="23" width="12" height="7" rx="2" fill="#92400E" stroke="#FACC15" strokeWidth="1" />
          <circle cx="29" cy="26.5" r="1.6" fill="#FDE047" />
          <circle cx="22" cy="14" r="5" fill="#FACC15" stroke="#0F766E" strokeWidth="1.2" />
          <text x="22" y="16" textAnchor="middle" fontSize="6.5" fill="#0F766E" fontWeight="bold">$</text>
        </>
      );

    case 'dropOut':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#BE123C" />
          <circle cx="24" cy="24" r="20" fill="#F43F5E" />
          <rect x="13" y="12" width="15" height="24" rx="2" fill="#FFFFFF" />
          <path d="M23 24H37M32 19L37 24L32 29" stroke="#FDE047" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="17" cy="24" r="1.5" fill="#BE123C" />
        </>
      );

    case 'workHarder':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#C2410C" />
          <circle cx="24" cy="24" r="20" fill="#F97316" />
          <circle cx="22" cy="25" r="9" fill="#FFFFFF" />
          <circle cx="22" cy="25" r="4" fill="#C2410C" />
          <polygon points="32,10 26,22 31,22 29,34 38,19 32.5,19" fill="#FEF08A" stroke="#7C2D12" strokeWidth="1" strokeLinejoin="round" />
        </>
      );

    case 'askRaise':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#15803D" />
          <circle cx="24" cy="24" r="20" fill="#22C55E" />
          <rect x="11" y="21" width="20" height="13" rx="2.5" fill="#FFFFFF" />
          <circle cx="21" cy="27.5" r="3.5" fill="#16A34A" />
          <polygon points="32,11 39,20 34.5,20 34.5,32 29.5,32 29.5,20 25,20" fill="#FDE047" stroke="#14532D" strokeWidth="1" />
        </>
      );

    case 'networkBoss':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4338CA" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" />
          {/* Coffee mug + handshake sparkle */}
          <rect x="13" y="20" width="16" height="14" rx="3" fill="#FFFFFF" />
          <path d="M29 22H32.5C34 22 35 23 35 24.5C35 26 34 27 32.5 27H29" stroke="#FFFFFF" strokeWidth="2.3" fill="none" />
          <rect x="15" y="23" width="12" height="4.5" rx="1" fill="#F59E0B" />
          <path d="M24 10L25.5 14L29.5 15.5L25.5 17L24 21L22.5 17L18.5 15.5L22.5 14L24 10Z" fill="#FEF08A" />
        </>
      );

    case 'slackOff':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#475569" />
          <circle cx="24" cy="24" r="20" fill="#64748B" />
          <rect x="16" y="12" width="16" height="24" rx="3.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="18" y="15" width="12" height="16" rx="1.5" fill="#38BDF8" />
          <circle cx="24" cy="33.5" r="1.2" fill="#94A3B8" />
          <circle cx="34" cy="14" r="3" fill="#FDE047" />
        </>
      );

    case 'resign':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#EF4444" />
          <rect x="11" y="18" width="18" height="14" rx="2.5" fill="#FFFFFF" />
          <path d="M16 18V15.5C16 14.6 16.7 14 17.6 14H22.4C23.3 14 24 14.6 24 15.5V18" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <path d="M27 25H38M33.5 20.5L38 25L33.5 29.5" stroke="#FEF08A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case 'ceoCrown':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E1B4B" />
          <circle cx="24" cy="24" r="20" fill="#312E81" />
          <path d="M11 31L13.5 16L20 22L24 13L28 22L34.5 16L37 31H11Z" fill="#FACC15" stroke="#FEF08A" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="11.5" y="31" width="25" height="4.5" rx="1.8" fill="#EAB308" />
          <circle cx="24" cy="12" r="2.2" fill="#FFFFFF" />
          <circle cx="13.5" cy="15.5" r="1.8" fill="#38BDF8" />
          <circle cx="34.5" cy="15.5" r="1.8" fill="#F43F5E" />
          <circle cx="24" cy="26.5" r="2" fill="#EF4444" />
        </>
      );

    case 'rnd':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#06B6D4" />
          {/* Laboratory flask */}
          <rect x="20" y="10" width="8" height="3" rx="1.2" fill="#ECFEFF" />
          <path d="M21 13V20L12.5 33.5C11.8 34.7 12.6 36 14 36H34C35.4 36 36.2 34.7 35.5 33.5L27 20V13H21Z" fill="#FFFFFF" />
          <path d="M15.2 29H32.8L34.4 32.5C34.8 33.4 34.1 34.2 33.2 34.2H14.8C13.9 34.2 13.2 33.4 13.6 32.5L15.2 29Z" fill="#22D3EE" />
          <circle cx="21" cy="26" r="1.8" fill="#A5F3FC" />
          <circle cx="26.5" cy="24" r="1.4" fill="#FACC15" />
          <circle cx="24" cy="31.5" r="1.5" fill="#0E7490" />
        </>
      );

    case 'marketing':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#BE185D" />
          <circle cx="24" cy="24" r="20" fill="#EC4899" />
          {/* Megaphone */}
          <path d="M13 21.5L29 14.5V31.5L13 25.5V21.5Z" fill="#FFFFFF" />
          <rect x="29" y="13.5" width="3.5" height="19" rx="1.6" fill="#FDE047" />
          <path d="M15 26L17.5 34H21L18.5 26.8" fill="#FCE7F3" />
          {/* Broadcast rays */}
          <path d="M35 17L38.5 14.5M35.5 23H39.5M35 29L38.5 31.5" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );

    case 'acquisition':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#065F46" />
          <circle cx="24" cy="24" r="20" fill="#059669" />
          {/* Two interlocking corporate towers / merge */}
          <rect x="11" y="18" width="11" height="17" rx="2" fill="#D1FAE5" />
          <rect x="26" y="13" width="11" height="22" rx="2" fill="#FFFFFF" />
          <rect x="13.5" y="21" width="2.5" height="2.5" fill="#065F46" />
          <rect x="17.5" y="21" width="2.5" height="2.5" fill="#065F46" />
          <rect x="28.5" y="16.5" width="2.5" height="2.5" fill="#059669" />
          <rect x="32.5" y="16.5" width="2.5" height="2.5" fill="#059669" />
          <rect x="28.5" y="21" width="2.5" height="2.5" fill="#059669" />
          <rect x="32.5" y="21" width="2.5" height="2.5" fill="#059669" />
          {/* Gold merge arrow */}
          <circle cx="24" cy="27" r="5.5" fill="#FACC15" stroke="#064E3B" strokeWidth="1.2" />
          <path d="M21.5 27H26.5M24.5 24.8L26.8 27L24.5 29.2" stroke="#064E3B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case 'corporateLoan':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#334155" />
          <circle cx="24" cy="24" r="20" fill="#475569" />
          {/* Classical bank pediment + pillars */}
          <polygon points="24,10 11,17 37,17" fill="#FDE047" />
          <rect x="12" y="17.5" width="24" height="2.5" rx="1" fill="#FFFFFF" />
          <rect x="14" y="20.5" width="3.5" height="11" fill="#E2E8F0" />
          <rect x="22.2" y="20.5" width="3.5" height="11" fill="#E2E8F0" />
          <rect x="30.5" y="20.5" width="3.5" height="11" fill="#E2E8F0" />
          <rect x="11" y="32" width="26" height="3.5" rx="1.2" fill="#FFFFFF" />
          <circle cx="34" cy="30" r="5.5" fill="#FACC15" stroke="#1E293B" strokeWidth="1.2" />
          <text x="34" y="32.3" textAnchor="middle" fontSize="7" fill="#1E293B" fontWeight="bold">$</text>
        </>
      );

    case 'ipoBell':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          {/* Exchange bell */}
          <path d="M24 12C18.5 12 15 16.5 15 22V28L12.5 31.5H35.5L33 28V22C33 16.5 29.5 12 24 12Z" fill="#FEF08A" stroke="#78350F" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="24" cy="11" r="2.2" fill="#FFFFFF" />
          <circle cx="24" cy="33.5" r="3" fill="#78350F" />
          {/* Sound waves */}
          <path d="M11 18C9.5 20 9.5 23 11 25" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M37 18C38.5 20 38.5 23 37 25" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      );

    case 'dividend':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#15803D" />
          <circle cx="24" cy="24" r="20" fill="#22C55E" />
          {/* Gold coin stack */}
          <ellipse cx="20" cy="31" rx="8" ry="3.2" fill="#EAB308" />
          <ellipse cx="20" cy="27" rx="8" ry="3.2" fill="#FACC15" />
          <ellipse cx="20" cy="23" rx="8" ry="3.2" fill="#FEF08A" />
          <circle cx="31.5" cy="18.5" r="7" fill="#FFFFFF" stroke="#15803D" strokeWidth="1.3" />
          <path d="M31.5 22V15M29 17.5L31.5 15L34 17.5" stroke="#15803D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case 'sellShares':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#C2410C" />
          <circle cx="24" cy="24" r="20" fill="#F97316" />
          {/* Stock certificate */}
          <rect x="12" y="13" width="18" height="22" rx="2.5" fill="#FFFFFF" />
          <line x1="15" y1="18" x2="27" y2="18" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="15" y1="22.5" x2="24" y2="22.5" stroke="#FDBA74" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32.5" cy="28" r="7" fill="#FEF08A" stroke="#9A3412" strokeWidth="1.2" />
          <text x="32.5" y="30.5" textAnchor="middle" fontSize="8.5" fill="#9A3412" fontWeight="bold">$</text>
        </>
      );

    case 'buyback':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#3730A3" />
          <circle cx="24" cy="24" r="20" fill="#4F46E5" />
          {/* Circular arrows */}
          <path d="M15 21C16.5 16 21 13 26.5 14C30 14.6 32.5 16.8 33.8 19.5" stroke="#A5F3FC" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <polygon points="35.5,21 30,19.5 34.5,15.5" fill="#A5F3FC" />
          <path d="M33 27C31.5 32 27 35 21.5 34C18 33.4 15.5 31.2 14.2 28.5" stroke="#FEF08A" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <polygon points="12.5,27 18,28.5 13.5,32.5" fill="#FEF08A" />
          <circle cx="24" cy="24" r="4.5" fill="#FFFFFF" />
        </>
      );

    case 'hrPayroll':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0284C7" />
          {/* Two team avatars */}
          <circle cx="18" cy="19" r="4" fill="#FFFFFF" />
          <path d="M11.5 31C11.5 27 14.5 24.5 18 24.5C21.5 24.5 24.5 27 24.5 31H11.5Z" fill="#E0F2FE" />
          <circle cx="30" cy="18" r="4.2" fill="#FEF08A" />
          <path d="M23.5 31C23.5 26.8 26.5 24.2 30 24.2C33.5 24.2 36.5 26.8 36.5 31H23.5Z" fill="#FACC15" />
        </>
      );

    case 'emigrate':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" />
          {/* Passport + Airplane */}
          <rect x="13" y="13" width="15" height="21" rx="2.5" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="20.5" cy="21" r="4" fill="none" stroke="#FACC15" strokeWidth="1.3" />
          <line x1="16.5" y1="21" x2="24.5" y2="21" stroke="#FACC15" strokeWidth="1" />
          <path d="M25 14L36 12L31 20L34 22L28 21L25 25L25 20L21 19L25 14Z" fill="#FFFFFF" />
        </>
      );

    case 'politics':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E3A8A" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" />
          {/* Capitol dome */}
          <path d="M18 19C18 14.5 21 12 24 12C27 12 30 14.5 30 19H18Z" fill="#FFFFFF" />
          <line x1="24" y1="9" x2="24" y2="12" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
          <rect x="13" y="19" width="22" height="2.5" rx="1" fill="#FACC15" />
          <rect x="14.5" y="21.5" width="3" height="10" fill="#E0E7FF" />
          <rect x="20" y="21.5" width="3" height="10" fill="#E0E7FF" />
          <rect x="25" y="21.5" width="3" height="10" fill="#E0E7FF" />
          <rect x="30.5" y="21.5" width="3" height="10" fill="#E0E7FF" />
          <rect x="11.5" y="31.5" width="25" height="3.5" rx="1" fill="#FFFFFF" />
        </>
      );

    case 'campaign':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#D97706" />
          {/* Podium & microphones */}
          <rect x="17" y="20" width="14" height="14" rx="2" fill="#FFFFFF" />
          <rect x="14" y="18" width="20" height="3" rx="1.2" fill="#FEF08A" />
          <path d="M20 18V14M28 18V14" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="20" cy="13.5" r="1.8" fill="#1E293B" />
          <circle cx="28" cy="13.5" r="1.8" fill="#1E293B" />
          <polygon points="24,23 25.4,26 28.5,26.3 26.1,28.3 26.8,31.4 24,29.7 21.2,31.4 21.9,28.3 19.5,26.3 22.6,26" fill="#EF4444" />
        </>
      );

    case 'decree':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#6D28D9" />
          <circle cx="24" cy="24" r="20" fill="#8B5CF6" />
          {/* Official scroll & gold seal */}
          <rect x="13" y="12" width="19" height="24" rx="3" fill="#FEF3C7" />
          <line x1="16.5" y1="17" x2="28.5" y2="17" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
          <line x1="16.5" y1="21.5" x2="27" y2="21.5" stroke="#B45309" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="29" cy="29" r="6" fill="#DC2626" stroke="#FACC15" strokeWidth="1.6" />
          <polygon points="29,26 30,28.2 32.3,28.4 30.5,29.9 31,32.2 29,31 27,32.2 27.5,29.9 25.7,28.4 28,28.2" fill="#FEF08A" />
        </>
      );

    case 'war':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" />
          {/* Crossed swords & shield */}
          <path d="M14 14L33 33M34 14L15 33" stroke="#E2E8F0" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M12 17L17 12M31 12L36 17" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M18 17H30V24C30 29 24 33 24 33C24 33 18 29 18 24V17Z" fill="#1E293B" stroke="#FACC15" strokeWidth="1.6" />
          <polygon points="24,20 26,25 22,25" fill="#EF4444" />
        </>
      );

    case 'peace':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0284C7" />
          <circle cx="24" cy="24" r="20" fill="#38BDF8" />
          {/* White dove & olive branch */}
          <path d="M13 24C16 17 22 15 27 18C29 15 33 14 35 16C33 19 32 22 30 25C32 28 30 32 24 33C18 33 14 29 13 24Z" fill="#FFFFFF" />
          <path d="M33 18C35 20 36 22 36 25" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="35.5" cy="22" r="1.8" fill="#22C55E" />
          <circle cx="29.5" cy="17.5" r="1.2" fill="#0F172A" />
        </>
      );

    case 'askMoney':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#15803D" />
          <circle cx="24" cy="24" r="20" fill="#22C55E" />
          {/* Banknote & open hand */}
          <rect x="13" y="13" width="22" height="13" rx="2.5" fill="#FEF08A" stroke="#166534" strokeWidth="1.4" />
          <circle cx="24" cy="19.5" r="3.8" fill="#16A34A" />
          <text x="24" y="21.5" textAnchor="middle" fontSize="7.5" fill="#FFFFFF" fontWeight="bold">$</text>
          <path d="M12 31C16 28 21 28 26 30L34 27C35.5 26.5 36.5 28 35.5 29.5L28 34.5C25 36 20 36 14 34L12 31Z" fill="#FDE68A" />
        </>
      );

    case 'coworker':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0E7490" />
          <circle cx="24" cy="24" r="20" fill="#06B6D4" />
          {/* Coffee cup & badge */}
          <rect x="14" y="18" width="16" height="14" rx="3" fill="#FFFFFF" />
          <path d="M30 21H33C34.5 21 35 23 35 24.5C35 26 34.5 28 33 28H30" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
          <path d="M18 14C18 12.5 19.5 12 19.5 10.5M23 14C23 12.5 24.5 12 24.5 10.5" stroke="#ECFEFF" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="17" y="22" width="10" height="5" rx="1.5" fill="#F59E0B" />
        </>
      );

    case 'heartToHeart':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#BE123C" />
          <circle cx="24" cy="24" r="20" fill="#F43F5E" />
          {/* Speech bubble with heart */}
          <path d="M12 15C12 13 14 11 17 11H31C34 11 36 13 36 15V26C36 28.5 34 30 31 30H22L15 35V30C13 29.5 12 28 12 26V15Z" fill="#FFFFFF" />
          <path d="M24 26.5C24 26.5 18 22.8 18 18.8C18 17 19.4 15.8 21 15.8C22.2 15.8 23.3 16.5 24 17.5C24.7 16.5 25.8 15.8 27 15.8C28.6 15.8 30 17 30 18.8C30 22.8 24 26.5 24 26.5Z" fill="#E11D48" />
        </>
      );

    case 'rumor':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#6B21A8" />
          <circle cx="24" cy="24" r="20" fill="#9333EA" />
          {/* Whispering mouth / warning lightning */}
          <path d="M12 16H34V28H22L15 34V28H12V16Z" fill="#FEF08A" />
          <polygon points="24,18 20,23 23.5,23 22,27.5 28,21.5 24.5,21.5" fill="#7E22CE" />
        </>
      );

    case 'businessTogether':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#0D9488" />
          {/* Golden coins & handshake bar */}
          <rect x="13" y="21" width="22" height="13" rx="2.5" fill="#FDE68A" />
          <path d="M19 21V17C19 15.5 20.5 14.5 22 14.5H26C27.5 14.5 29 15.5 29 17V21" stroke="#FFFFFF" strokeWidth="2.5" fill="none" />
          <circle cx="24" cy="27.5" r="4" fill="#059669" />
          <text x="24" y="29.8" textAnchor="middle" fontSize="8" fill="#FFFFFF" fontWeight="bold">$</text>
        </>
      );

    case 'jobReferral':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" />
          {/* ID card & gold star */}
          <rect x="12" y="15" width="24" height="18" rx="3" fill="#FFFFFF" />
          <circle cx="19" cy="22" r="3.2" fill="#2563EB" />
          <path d="M14.5 29.5C15.5 27 17.5 26 19 26C20.5 26 22.5 27 23.5 29.5" fill="#2563EB" />
          <polygon points="30,19 31.3,21.8 34.3,22.2 32.1,24.2 32.7,27.2 30,25.7 27.3,27.2 27.9,24.2 25.7,22.2 28.7,21.8" fill="#F59E0B" />
        </>
      );

    case 'megaMansion':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          {/* Grand mansion wings & pool */}
          <polygon points="10,22 24,13 38,22" fill="#78350F" />
          <rect x="12" y="22" width="24" height="11" fill="#FFFFFF" />
          <rect x="21" y="24" width="6" height="9" fill="#92400E" />
          <rect x="14" y="24.5" width="4" height="4" fill="#38BDF8" />
          <rect x="30" y="24.5" width="4" height="4" fill="#38BDF8" />
          <rect x="14" y="34" width="20" height="3" rx="1.5" fill="#38BDF8" />
        </>
      );

    case 'castle':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4338CA" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" />
          {/* Medieval stone castle with flags */}
          <rect x="12" y="20" width="6" height="15" fill="#E2E8F0" />
          <rect x="30" y="20" width="6" height="15" fill="#E2E8F0" />
          <rect x="18" y="23" width="12" height="12" fill="#CBD5E1" />
          <polygon points="11.5,20 15,13 18.5,20" fill="#EF4444" />
          <polygon points="29.5,20 33,13 36.5,20" fill="#EF4444" />
          <polygon points="20,23 24,14 28,23" fill="#F59E0B" />
          <path d="M21 35V29C21 27.3 22.3 26 24 26C25.7 26 27 27.3 27 29V35H21Z" fill="#475569" />
        </>
      );

    case 'island':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0284C7" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" />
          {/* Tropical island + palm */}
          <path d="M10 30C14 27 20 27 24 28C28 27 34 27 38 30V35C34 38 14 38 10 35V30Z" fill="#0369A1" />
          <ellipse cx="24" cy="29" rx="11" ry="4" fill="#FDE047" />
          <path d="M24 28C24 23 26 19 28 16" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M28 16C24 14 20 16 19 18M28 16C31 14 35 16 36 18M28 16C26 12 28 10 30 11" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </>
      );

    case 'skyscraper':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#334155" />
          {/* Sleek glass tower */}
          <line x1="24" y1="8" x2="24" y2="14" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
          <polygon points="18,36 19,14 29,14 30,36" fill="#38BDF8" />
          <line x1="24" y1="14" x2="24" y2="36" stroke="#E0F2FE" strokeWidth="1.5" />
          <line x1="19" y1="20" x2="29" y2="20" stroke="#0284C7" strokeWidth="1.4" />
          <line x1="19" y1="26" x2="29" y2="26" stroke="#0284C7" strokeWidth="1.4" />
          <line x1="18.5" y1="32" x2="29.5" y2="32" stroke="#0284C7" strokeWidth="1.4" />
        </>
      );

    case 'smartCity':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#065F46" />
          <circle cx="24" cy="24" r="20" fill="#10B981" />
          {/* Futuristic futuristic skyline + golden dome */}
          <rect x="11" y="21" width="6" height="14" rx="1" fill="#E0F2FE" />
          <rect x="19" y="13" width="10" height="22" rx="2" fill="#FFFFFF" />
          <rect x="31" y="18" width="6" height="17" rx="1" fill="#BAE6FD" />
          <circle cx="24" cy="13" r="4" fill="#FACC15" />
          <path d="M10 34H38" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );

    case 'hypercar':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B91C1C" />
          <circle cx="24" cy="24" r="20" fill="#EF4444" />
          {/* Sleek wedge hypercar */}
          <path d="M9 27L16 20H29L38 25V29H9V27Z" fill="#FACC15" />
          <polygon points="18,20.5 22,17 28,17 31,20.5" fill="#1E293B" />
          <circle cx="15.5" cy="29.5" r="3.8" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.5" />
          <circle cx="32.5" cy="29.5" r="3.8" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.5" />
        </>
      );

    case 'privateJet':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E293B" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" />
          {/* Executive jet silhouette */}
          <path d="M12 28L20 23L17 13L21 12L26 20L35 16C36.5 15.5 37.5 17 36.5 18.2L28 24L31 33L27.5 34L23 26.5L14 31L12 28Z" fill="#FFFFFF" />
          <path d="M27 21L33 17.5" stroke="#FACC15" strokeWidth="1.5" strokeLinecap="round" />
        </>
      );

    case 'gigaYacht':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0284C7" />
          {/* Multi-deck superyacht */}
          <polygon points="9,27 39,25 35,32 13,32" fill="#FFFFFF" />
          <polygon points="15,26 20,21 31,21 34,25.5" fill="#E2E8F0" />
          <rect x="21" y="18" width="7" height="3" rx="1" fill="#FACC15" />
          <path d="M10 34C14 32.5 18 35 22 33.5C26 32 30 35 38 33.5" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      );

    case 'masterpiece':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9A3412" />
          <circle cx="24" cy="24" r="20" fill="#EA580C" />
          {/* Ornate gold frame & painted portrait/sun */}
          <rect x="13" y="12" width="22" height="24" rx="2" fill="#FACC15" />
          <rect x="16" y="15" width="16" height="18" fill="#1E3A8A" />
          <circle cx="26" cy="20" r="3" fill="#FEF08A" />
          <path d="M16 33L21 24L25 28L28 25L32 33H16Z" fill="#F97316" />
        </>
      );

    case 'sportsTeam':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#15803D" />
          <circle cx="24" cy="24" r="20" fill="#16A34A" />
          {/* Championship gold trophy */}
          <path d="M17 13H31V21C31 25 28 28 24 28C20 28 17 25 17 21V13Z" fill="#FACC15" />
          <path d="M17 15H13.5C13.5 20 15 22 17 22M31 15H34.5C34.5 20 33 22 31 22" stroke="#FEF08A" strokeWidth="2.2" fill="none" />
          <rect x="22" y="28" width="4" height="5" fill="#EAB308" />
          <rect x="18" y="33" width="12" height="3.5" rx="1" fill="#FEF08A" />
        </>
      );

    case 'spaceStation':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#312E81" />
          {/* Orbital ring + solar panels + stars */}
          <circle cx="14" cy="14" r="1.2" fill="#FEF08A" />
          <circle cx="35" cy="15" r="1" fill="#FFFFFF" />
          <circle cx="34" cy="34" r="1.3" fill="#BAE6FD" />
          <rect x="10" y="21" width="9" height="6" rx="1" fill="#38BDF8" />
          <rect x="29" y="21" width="9" height="6" rx="1" fill="#38BDF8" />
          <circle cx="24" cy="24" r="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="2.5" fill="#22D3EE" />
        </>
      );

    case 'mutant':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#581C87" />
          <circle cx="24" cy="24" r="20" fill="#9333EA" />
          {/* Glowing bio-mutant helix & aura */}
          <circle cx="24" cy="24" r="11" fill="none" stroke="#34D399" strokeWidth="1.8" strokeDasharray="3 2" />
          <path d="M19 13C19 18 29 18 29 24C29 30 19 30 19 35" stroke="#FACC15" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M29 13C29 18 19 18 19 24C19 30 29 30 29 35" stroke="#22D3EE" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="24" r="3.2" fill="#F43F5E" />
        </>
      );

    case 'sanity':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#312E81" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" />
          {/* Glowing psychic eye */}
          <path d="M11 24C15 17 20 15 24 15C28 15 33 17 37 24C33 31 28 33 24 33C20 33 15 31 11 24Z" fill="#FFFFFF" />
          <circle cx="24" cy="24" r="5.5" fill="#7C3AED" />
          <circle cx="24" cy="24" r="2.5" fill="#0F172A" />
          <circle cx="25.5" cy="22.5" r="1" fill="#FFFFFF" />
        </>
      );

    case 'worldDestroyer':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#450A0A" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" />
          {/* Shattered planet & crimson shockwave */}
          <circle cx="24" cy="24" r="11" fill="#1E293B" stroke="#FACC15" strokeWidth="1.5" />
          <path d="M18 15L23 22L19 26L25 33" stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M29 16L25 22L30 27" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="24" cy="24" r="3" fill="#FEF08A" />
        </>
      );

    case 'nepoCrown':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#78350F" />
          <circle cx="24" cy="24" r="20" fill="#D97706" />
          {/* Royal VIP crown & protective umbrella arc */}
          <path d="M11 20C14 14 19 12 24 12C29 12 34 14 37 20" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M13 31L15 19L20 24L24 17L28 24L33 19L35 31Z" fill="#FDE047" stroke="#92400E" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="13" y="31" width="22" height="4" rx="1.5" fill="#FFFBEB" />
          <circle cx="24" cy="25" r="2" fill="#DC2626" />
        </>
      );

    case 'siphonTax':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#064E3B" />
          <circle cx="24" cy="24" r="20" fill="#059669" />
          {/* Golden vault/piggy eating green tax bills */}
          <rect x="12" y="12" width="14" height="8" rx="1.5" transform="rotate(-12 12 12)" fill="#A7F3D0" stroke="#065F46" strokeWidth="1.2" />
          <circle cx="25" cy="27" r="9.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
          <rect x="20" y="21" width="10" height="2.4" rx="1" fill="#78350F" />
          <text x="25" y="31" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#78350F">$</text>
        </>
      );

    case 'rubberStamp':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7F1D1D" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" />
          {/* Official red rubber stamp & VIP seal */}
          <path d="M21 12H27V18C27 20 30 22 32 24H16C18 22 21 20 21 18Z" fill="#FDE047" stroke="#78350F" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="14" y="24" width="20" height="4.5" rx="1.5" fill="#FFFFFF" />
          <rect x="12" y="31" width="24" height="4" rx="1.5" fill="#FCA5A5" />
        </>
      );

    case 'coverTracks':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E293B" />
          <circle cx="24" cy="24" r="20" fill="#475569" />
          {/* Shredder / shield hiding ledger lines */}
          <rect x="14" y="11" width="20" height="12" rx="2" fill="#F8FAFC" />
          <path d="M18 15H30M18 19H26" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="12" y="22" width="24" height="5" rx="2" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.4" />
          <path d="M16 27V36M21 27V35M27 27V36M32 27V35" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case 'entranceExam':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E40AF" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" />
          {/* Exam paper + red A+ stamp + pencil */}
          <rect x="13" y="11" width="19" height="26" rx="3" fill="#FFFFFF" />
          <line x1="16.5" y1="16.5" x2="28" y2="16.5" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
          <line x1="16.5" y1="21" x2="25" y2="21" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
          <circle cx="21" cy="28.5" r="4.5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.4" />
          <text x="21" y="30.5" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#DC2626">A+</text>
          <path d="M29 33L36 17L39 18.5L32 34.5L28 36L29 33Z" fill="#FACC15" stroke="#1E3A8A" strokeWidth="1" />
        </>
      );

    case 'studyAbroad':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#0D9488" />
          {/* Globe + flying plane + graduation cap */}
          <circle cx="23" cy="26" r="10.5" fill="#0284C7" stroke="#CCFBF1" strokeWidth="1.5" />
          <path d="M17 20C20 22 21 27 18 32M27 18C26 23 27 28 30 31M13 26H33" stroke="#7DD3FC" strokeWidth="1.3" fill="none" />
          <path d="M24 9L34 13.5L24 18L14 13.5Z" fill="#0F172A" />
          <line x1="33" y1="14" x2="33" y2="19" stroke="#FACC15" strokeWidth="1.8" />
          <path d="M29 21L38 18L34 25L31 23.5Z" fill="#FEF08A" />
        </>
      );

    case 'scholarship':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          {/* Gold rosette ribbon + star */}
          <polygon points="18,28 15,38 21,35 24,38 27,35 33,38 30,28" fill="#DC2626" />
          <circle cx="24" cy="20.5" r="9.5" fill="#FEF08A" stroke="#78350F" strokeWidth="1.5" />
          <polygon points="24,13.5 26,18 31,18.5 27.2,21.5 28.2,26.5 24,24 19.8,26.5 20.8,21.5 17,18.5 22,18" fill="#D97706" />
        </>
      );

    case 'olympiad':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4338CA" />
          <circle cx="24" cy="24" r="20" fill="#4F46E5" />
          {/* Gold laurel medal */}
          <path d="M17 11H22L24 18H19Z" fill="#EF4444" />
          <path d="M31 11H26L24 18H29Z" fill="#F97316" />
          <circle cx="24" cy="26" r="8.5" fill="#FACC15" stroke="#FEF08A" strokeWidth="1.5" />
          <text x="24" y="29" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#78350F">1</text>
        </>
      );

    case 'studentCouncil':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" />
          {/* Megaphone + 3 student stars */}
          <path d="M13 21L27 15V31L13 25Z" fill="#FFFFFF" />
          <rect x="27" y="14" width="3" height="18" rx="1.5" fill="#FACC15" />
          <path d="M16 25.5L18 33H21L19 26.2" fill="#E0F2FE" />
          <circle cx="34.5" cy="18" r="2" fill="#FEF08A" />
          <circle cx="36" cy="24" r="2" fill="#FEF08A" />
          <circle cx="34" cy="30" r="2" fill="#FEF08A" />
        </>
      );

    case 'varsitySports':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#C2410C" />
          <circle cx="24" cy="24" r="20" fill="#EA580C" />
          {/* Championship ball + speed streak */}
          <circle cx="25" cy="24" r="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.4" />
          <polygon points="25,18 29,21.5 27.5,26.5 22.5,26.5 21,21.5" fill="#1E293B" />
          <path d="M10 19H15M8 24H14M10 29H15" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case 'volunteering':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#047857" />
          <circle cx="24" cy="24" r="20" fill="#10B981" />
          {/* Helping hands cradling warm heart */}
          <path d="M24 27C24 27 16 21.5 16 17C16 14.5 18 13 20.2 13C22 13 23.3 14 24 15.2C24.7 14 26 13 27.8 13C30 13 32 14.5 32 17C32 21.5 24 27 24 27Z" fill="#FDA4AF" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M11 26C14 25 18 28 24 31C30 28 34 25 37 26C35 32 30 35.5 24 35.5C18 35.5 13 32 11 26Z" fill="#FFFFFF" />
        </>
      );

    case 'roboticsClub':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0E7490" />
          <circle cx="24" cy="24" r="20" fill="#06B6D4" />
          {/* Cute robot head + antenna */}
          <line x1="24" y1="10" x2="24" y2="15" stroke="#FEF08A" strokeWidth="2.2" />
          <circle cx="24" cy="10" r="2.2" fill="#FACC15" />
          <rect x="13" y="15" width="22" height="17" rx="4" fill="#FFFFFF" />
          <rect x="16" y="19" width="16" height="6" rx="2" fill="#0F172A" />
          <circle cx="20" cy="22" r="1.8" fill="#22D3EE" />
          <circle cx="28" cy="22" r="1.8" fill="#22D3EE" />
          <rect x="18" y="27.5" width="12" height="2.2" rx="1" fill="#64748B" />
        </>
      );

    case 'artsMusic':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9D174D" />
          <circle cx="24" cy="24" r="20" fill="#EC4899" />
          {/* Musical eighth note + palette dots */}
          <ellipse cx="18" cy="30" rx="4.5" ry="3.4" fill="#FFFFFF" />
          <ellipse cx="29" cy="28" rx="4.5" ry="3.4" fill="#FEF08A" />
          <path d="M21.5 29V15L32.5 13V27" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M21.5 18L32.5 16" stroke="#FEF08A" strokeWidth="2.4" />
          <circle cx="14" cy="17" r="2.2" fill="#38BDF8" />
          <circle cx="35" cy="19" r="2.2" fill="#34D399" />
        </>
      );

    case 'bluechip':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E3A8A" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" />
          <rect x="13" y="26" width="4.5" height="9" rx="1" fill="#93C5FD" />
          <rect x="20" y="21" width="4.5" height="14" rx="1" fill="#BFDBFE" />
          <rect x="27" y="15" width="4.5" height="20" rx="1" fill="#FFFFFF" />
          <path d="M12 22L20 16L26 18L35 11" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <polygon points="35,10 31,11.5 34.5,14.5" fill="#FACC15" />
        </>
      );

    case 'gold':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#92400E" />
          <circle cx="24" cy="24" r="20" fill="#D97706" />
          {/* Stacked Gold Ingots */}
          <polygon points="11,32 15,24 23,24 26,32" fill="#FACC15" stroke="#FEF08A" strokeWidth="1.2" />
          <polygon points="22,32 25,24 33,24 37,32" fill="#FDE047" stroke="#FEF9C3" strokeWidth="1.2" />
          <polygon points="16.5,24 19.5,16 28.5,16 31.5,24" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="34" cy="15" r="2" fill="#FFFFFF" />
        </>
      );

    case 'insiderTrade':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#312E81" />
          <circle cx="24" cy="24" r="20" fill="#4338CA" />
          {/* Confidential Folder + Rising Chart & Eye */}
          <rect x="12" y="14" width="24" height="20" rx="3" fill="#1E1B4B" stroke="#818CF8" strokeWidth="1.5" />
          <path d="M15 28L21 22L25 25L33 17" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx="24" cy="24" rx="5.5" ry="3.2" fill="#FACC15" opacity="0.9" />
          <circle cx="24" cy="24" r="1.6" fill="#0F172A" />
        </>
      );

    case 'syndicate':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#18181B" />
          <circle cx="24" cy="24" r="20" fill="#27272A" />
          {/* Fedora Hat + Crimson Tie */}
          <path d="M10 23C14 21 34 21 38 23C34 25 14 25 10 23Z" fill="#E4E4E7" />
          <path d="M16 22L18.5 13.5C21 12.5 27 12.5 29.5 13.5L32 22Z" fill="#52525B" />
          <rect x="16.5" y="20" width="15" height="2.2" fill="#DC2626" />
          <polygon points="24,26 21,30 24,37 27,30" fill="#EF4444" />
        </>
      );

    case 'launder':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#065F46" />
          <circle cx="24" cy="24" r="20" fill="#059669" />
          {/* Revolving Wash Arrows + Clean Bill */}
          <rect x="15" y="18" width="18" height="12" rx="2" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="3.2" fill="#059669" />
          <path d="M12 18C15 12 24 10 31 13" stroke="#FEF08A" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M36 30C33 36 24 38 17 35" stroke="#6EE7B7" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <circle cx="34" cy="14" r="2" fill="#FEF08A" />
        </>
      );

    case 'fameStar':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#A21CAF" />
          <circle cx="24" cy="24" r="20" fill="#D946EF" />
          {/* Radiant Gold Superstar */}
          <polygon
            points="24,10 27.8,18.2 36.8,19.3 30.1,25.5 31.9,34.4 24,30 16.1,34.4 17.9,25.5 11.2,19.3 20.2,18.2"
            fill="#FACC15"
            stroke="#FEF9C3"
            strokeWidth="1.5"
          />
          <circle cx="13" cy="13" r="1.8" fill="#FFFFFF" />
          <circle cx="35" cy="13" r="1.8" fill="#FFFFFF" />
        </>
      );

    case 'audition':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#BE185D" />
          <circle cx="24" cy="24" r="20" fill="#EC4899" />
          {/* Stage Microphone + Spotlight */}
          <rect x="19.5" y="12" width="9" height="13" rx="4.5" fill="#F8FAFC" />
          <line x1="20" y1="16" x2="28" y2="16" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="20" y1="19.5" x2="28" y2="19.5" stroke="#94A3B8" strokeWidth="1.4" />
          <path d="M16 21C16 26 32 26 32 21" stroke="#FEF08A" strokeWidth="2.2" fill="none" />
          <line x1="24" y1="26" x2="24" y2="35" stroke="#FEF08A" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="18" y1="35" x2="30" y2="35" stroke="#FEF08A" strokeWidth="2.6" strokeLinecap="round" />
        </>
      );

    case 'worldTour':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#6D28D9" />
          <circle cx="24" cy="24" r="20" fill="#8B5CF6" />
          {/* Stadium Spotlight + Globe */}
          <circle cx="24" cy="26" r="10" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="1.5" />
          <path d="M14 26H34M24 16V36" stroke="#BAE6FD" strokeWidth="1.3" />
          <polygon points="15,15 24,11 33,15 24,19" fill="#FACC15" />
          <circle cx="13" cy="14" r="2" fill="#FEF08A" />
          <circle cx="35" cy="14" r="2" fill="#FEF08A" />
        </>
      );

    case 'celebBrand':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          {/* Luxury Perfume/Fashion Bag + Crown */}
          <path d="M15 20H33L31 35H17Z" fill="#FFFBEB" stroke="#78350F" strokeWidth="1.4" />
          <path d="M19 20V17C19 14 29 14 29 17V20" stroke="#78350F" strokeWidth="2.2" fill="none" />
          <polygon points="24,23 26,27 30,27.5 27,30 27.8,33.5 24,31.5 20.2,33.5 21,30 18,27.5 22,27" fill="#D97706" />
        </>
      );

    case 'martialArts':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" />
          {/* Martial Arts Gi Collar & Black Belt */}
          <path d="M14 14L24 24L34 14V34H14Z" fill="#FFFFFF" />
          <path d="M14 14L24 24L34 14" stroke="#E2E8F0" strokeWidth="2" fill="none" />
          <rect x="13" y="25" width="22" height="4.2" rx="1" fill="#0F172A" />
          <path d="M21 29L18 36M27 29L30 36" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
          <rect x="29" y="25.8" width="4" height="2.6" fill="#FACC15" />
        </>
      );

    case 'longevity':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0E7490" />
          <circle cx="24" cy="24" r="20" fill="#06B6D4" />
          {/* Glowing DNA Double Helix */}
          <path d="M17 12C29 16 19 22 31 24C19 26 29 32 17 36" stroke="#FEF08A" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M31 12C19 16 29 22 17 24C29 26 19 32 31 36" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <line x1="19" y1="15" x2="29" y2="15" stroke="#A5F3FC" strokeWidth="1.6" />
          <line x1="19" y1="33" x2="29" y2="33" stroke="#A5F3FC" strokeWidth="1.6" />
        </>
      );

    case 'legacy':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#854D0E" />
          <circle cx="24" cy="24" r="20" fill="#CA8A04" />
          {/* Family Crest Shield & Crown */}
          <path d="M15 16H33V25C33 31 24 36 24 36C24 36 15 31 15 25Z" fill="#FEF9C3" stroke="#713F12" strokeWidth="1.5" />
          <polygon points="18,14 20,10 24,13 28,10 30,14" fill="#FDE047" />
          <path d="M24 20V31M19 24H29" stroke="#B45309" strokeWidth="2.6" strokeLinecap="round" />
        </>
      );

    case 'rival':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9A3412" />
          <circle cx="24" cy="24" r="20" fill="#EA580C" />
          {/* Crossed Swords */}
          <line x1="14" y1="34" x2="33" y2="13" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
          <line x1="34" y1="34" x2="15" y2="13" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" />
          <line x1="13" y1="28" x2="19" y2="34" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="35" y1="28" x2="29" y2="34" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
        </>
      );

    case 'sabotage':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7F1D1D" />
          <circle cx="24" cy="24" r="20" fill="#B91C1C" />
          {/* Dagger & Shatter Bolt */}
          <polygon points="24,10 28,24 24,27 20,24" fill="#E2E8F0" />
          <rect x="18" y="25" width="12" height="3" rx="1" fill="#FACC15" />
          <rect x="22.5" y="28" width="3" height="7" rx="1" fill="#1E293B" />
          <path d="M12 17L16 20M36 17L32 20" stroke="#FCA5A5" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'military':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#14532D" />
          <circle cx="24" cy="24" r="20" fill="#166534" />
          {/* Gold Officer Star & Chevrons */}
          <polygon points="24,9 26.8,16 34.2,16.5 28.5,21.2 30.3,28.5 24,24.5 17.7,28.5 19.5,21.2 13.8,16.5 21.2,16" fill="#FACC15" />
          <path d="M14 31L24 27L34 31" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M16 36L24 32.5L32 36" stroke="#86EFAC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case 'police':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E3A8A" />
          <circle cx="24" cy="24" r="20" fill="#1D4ED8" />
          {/* Police Shield & Gold Star */}
          <path d="M24 10L35 14V24C35 31 24 37 24 37C24 37 13 31 13 24V14L24 10Z" fill="#0F172A" stroke="#FACC15" strokeWidth="2" />
          <polygon points="24,15 26,20 31.2,20.4 27.2,23.8 28.4,29 24,26.2 19.6,29 20.8,23.8 16.8,20.4 22,20" fill="#FDE047" />
        </>
      );

    case 'enlist':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#3F6212" />
          <circle cx="24" cy="24" r="20" fill="#4D7C0F" />
          {/* Combat Helmet & Dog Tags */}
          <path d="M12 25C12 16 17.5 11 24 11C30.5 11 36 16 36 25H12Z" fill="#1A2E05" />
          <rect x="11" y="24" width="26" height="3.2" rx="1.6" fill="#A3E635" />
          <rect x="17" y="29" width="6" height="8" rx="2" fill="#E2E8F0" />
          <rect x="25" y="29" width="6" height="8" rx="2" fill="#CBD5E1" />
          <circle cx="20" cy="31" r="1" fill="#334155" />
          <circle cx="28" cy="31" r="1" fill="#334155" />
        </>
      );

    case 'policeAcademy':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#172554" />
          <circle cx="24" cy="24" r="20" fill="#1E40AF" />
          {/* Academy Cap & Emblem */}
          <path d="M10 19L24 12L38 19L33 25H15L10 19Z" fill="#0F172A" />
          <rect x="14" y="24" width="20" height="3" rx="1" fill="#FACC15" />
          <path d="M14 27C18 31 30 31 34 27" stroke="#020617" strokeWidth="3.5" fill="none" />
          <polygon points="24,15 25.5,18.2 29,18.6 26.3,20.8 27.1,24 24,22.2 20.9,24 21.7,20.8 19,18.6 22.5,18.2" fill="#FDE047" />
        </>
      );

    case 'rankInsignia':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#B91C1C" />
          {/* Epaulette Board with Gold Stars */}
          <rect x="15" y="10" width="18" height="28" rx="3" fill="#7F1D1D" stroke="#FACC15" strokeWidth="2.2" />
          <line x1="17" y1="31" x2="31" y2="31" stroke="#FDE047" strokeWidth="2.5" />
          <polygon points="24,13 25.4,16 28.6,16.3 26.2,18.4 26.9,21.5 24,19.8 21.1,21.5 21.8,18.4 19.4,16.3 22.6,16" fill="#FEF08A" />
          <circle cx="24" cy="26" r="2.2" fill="#FACC15" />
        </>
      );

    case 'commandPuzzle':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#0D9488" />
          {/* Tactical Command Map & Compass */}
          <rect x="11" y="13" width="26" height="22" rx="3" fill="#ECFEFF" />
          <path d="M15 29L20 20L27 25L33 17" stroke="#0F766E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="20" cy="20" r="2.2" fill="#EF4444" />
          <circle cx="33" cy="17" r="2.4" fill="#F59E0B" />
          <path d="M14 16H22" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'powerAbuse':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4C1D95" />
          <circle cx="24" cy="24" r="20" fill="#6D28D9" />
          {/* Scales of Justice Tilted with Cash */}
          <line x1="24" y1="11" x2="24" y2="35" stroke="#FACC15" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="13" y1="21" x2="35" y2="15" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="10" y="23" width="9" height="6" rx="1.5" fill="#22C55E" />
          <circle cx="34" cy="21" r="4" fill="#FCA5A5" />
          <rect x="17" y="34" width="14" height="3" rx="1.5" fill="#FACC15" />
        </>
      );

    case 'sideGigDriver':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#047857" />
          <circle cx="24" cy="24" r="20" fill="#10B981" />
          {/* Delivery Scooter & Thermal Box */}
          <rect x="11" y="16" width="11" height="10" rx="2" fill="#FACC15" />
          <path d="M22 25H34L31 18H26" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="16" cy="31" r="4" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.8" />
          <circle cx="32" cy="31" r="4" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.8" />
        </>
      );

    case 'sideGigBarista':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#78350F" />
          <circle cx="24" cy="24" r="20" fill="#B45309" />
          {/* Coffee Cup & Latte Steam */}
          <path d="M14 20H30V29C30 33 27 35 22 35C17 35 14 33 14 29V20Z" fill="#FEF3C7" />
          <path d="M30 22H33C35 22 36 23.5 36 25.5C36 27.5 35 29 33 29H30" stroke="#FEF3C7" strokeWidth="2.4" fill="none" />
          <path d="M19 16C19 13 21 13 21 11M25 16C25 13 27 13 27 11" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      );

    case 'sideGigCashier':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0284C7" />
          {/* Cash Register & Receipt */}
          <rect x="12" y="21" width="24" height="14" rx="2.5" fill="#F8FAFC" />
          <rect x="15" y="13" width="12" height="8" rx="1.5" fill="#BAE6FD" />
          <rect x="16" y="24" width="16" height="4" rx="1" fill="#0EA5E9" />
          <circle cx="29" cy="17" r="2.5" fill="#FACC15" />
          <rect x="16" y="30" width="16" height="2.5" rx="1" fill="#94A3B8" />
        </>
      );

    case 'sideGigPet':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#C2410C" />
          <circle cx="24" cy="24" r="20" fill="#F97316" />
          {/* Playful Paw Print */}
          <ellipse cx="24" cy="29" rx="7" ry="5.5" fill="#FFF7ED" />
          <circle cx="15" cy="21" r="3" fill="#FFF7ED" />
          <circle cx="21" cy="16" r="3" fill="#FFF7ED" />
          <circle cx="27" cy="16" r="3" fill="#FFF7ED" />
          <circle cx="33" cy="21" r="3" fill="#FFF7ED" />
        </>
      );

    case 'sideGigEvent':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9333EA" />
          <circle cx="24" cy="24" r="20" fill="#A855F7" />
          {/* VIP Lanyard Badge & Spotlight */}
          <path d="M18 11L24 18L30 11" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <rect x="14" y="18" width="20" height="17" rx="3" fill="#FFFFFF" />
          <rect x="14" y="18" width="20" height="5" rx="2" fill="#EC4899" />
          <circle cx="24" cy="29" r="3.2" fill="#A855F7" />
        </>
      );

    case 'sideGigTutor':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" />
          {/* Chalkboard & A+ */}
          <rect x="11" y="14" width="26" height="19" rx="2.5" fill="#1E293B" stroke="#FDE047" strokeWidth="2" />
          <path d="M17 28L20 19L23 28M18 25.5H22" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M27 23.5H32M29.5 21V26" stroke="#4ADE80" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case 'sideGigDev':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#1E293B" />
          {/* Terminal Code Brackets */}
          <path d="M19 17L12 24L19 31" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M29 17L36 24L29 31" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <line x1="26" y1="15" x2="22" y2="33" stroke="#4ADE80" strokeWidth="2.8" strokeLinecap="round" />
        </>
      );

    case 'sideGigDesign':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#BE185D" />
          <circle cx="24" cy="24" r="20" fill="#EC4899" />
          {/* Pen Nib & Color Swatches */}
          <polygon points="24,11 32,26 24,35 16,26" fill="#FDF2F8" />
          <circle cx="24" cy="24" r="2.6" fill="#BE185D" />
          <line x1="24" y1="11" x2="24" y2="21.5" stroke="#BE185D" strokeWidth="2" />
          <circle cx="13" cy="16" r="2.5" fill="#FACC15" />
          <circle cx="35" cy="16" r="2.5" fill="#38BDF8" />
        </>
      );

    case 'sideGigStream':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#DC2626" />
          <circle cx="24" cy="24" r="20" fill="#EF4444" />
          {/* Ring Light & Broadcast Mic */}
          <circle cx="24" cy="22" r="9" stroke="#FEF08A" strokeWidth="2.6" fill="none" />
          <rect x="21" y="17" width="6" height="10" rx="3" fill="#FFFFFF" />
          <line x1="24" y1="27" x2="24" y2="35" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="19" y1="35" x2="29" y2="35" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );

    case 'sideGigTrainer':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" />
          {/* Kettlebell & Stopwatch */}
          <path d="M19 18C19 14.5 21 13 24 13C27 13 29 14.5 29 18" stroke="#FEF08A" strokeWidth="2.8" fill="none" />
          <circle cx="24" cy="27" r="9" fill="#0F172A" />
          <path d="M24 23V27L27 29" stroke="#5EEAD4" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </>
      );

    case 'sideGigModder':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4338CA" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" />
          {/* Gamepad & Wrench */}
          <rect x="11" y="18" width="26" height="14" rx="6" fill="#E0E7FF" />
          <path d="M16 25H20M18 23V27" stroke="#312E81" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="29" cy="23.5" r="1.8" fill="#EF4444" />
          <circle cx="32.5" cy="26.5" r="1.8" fill="#10B981" />
        </>
      );

    case 'sideGigQuant':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#064E3B" />
          <circle cx="24" cy="24" r="20" fill="#047857" />
          {/* Candlesticks & Algo Pulse */}
          <line x1="15" y1="15" x2="15" y2="33" stroke="#6EE7B7" strokeWidth="1.8" />
          <rect x="13" y="21" width="4" height="8" rx="1" fill="#34D399" />
          <line x1="24" y1="13" x2="24" y2="33" stroke="#FCA5A5" strokeWidth="1.8" />
          <rect x="22" y="18" width="4" height="9" rx="1" fill="#F87171" />
          <line x1="33" y1="11" x2="33" y2="30" stroke="#FEF08A" strokeWidth="1.8" />
          <rect x="31" y="14" width="4" height="10" rx="1" fill="#FACC15" />
        </>
      );

    case 'mutantHub':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#2E1065" />
          <circle cx="24" cy="24" r="20" fill="#4C1D95" />
          {/* Crimson-Violet Mutant Core */}
          <circle cx="24" cy="24" r="11" fill="#9F1239" opacity="0.65" />
          <polygon points="24,10 28,20 38,24 28,28 24,38 20,28 10,24 20,20" fill="#F43F5E" />
          <circle cx="24" cy="24" r="4.5" fill="#FDF2F8" />
        </>
      );

    case 'soulOrb':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#3B0764" />
          <circle cx="24" cy="24" r="20" fill="#6B21A8" />
          {/* Swirling Ethereal Soul Orb */}
          <circle cx="24" cy="24" r="11" fill="#C084FC" opacity="0.45" />
          <circle cx="24" cy="24" r="7.5" fill="#E879F9" />
          <path d="M15 20C19 14 29 14 33 20M15 28C19 34 29 34 33 28" stroke="#FAE8FF" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="24" r="3" fill="#FFFFFF" />
        </>
      );

    case 'cityDestroy':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#450A0A" />
          <circle cx="24" cy="24" r="20" fill="#7F1D1D" />
          {/* Shattering Skyline & Crimson Beam */}
          <rect x="11" y="23" width="6" height="12" fill="#1E293B" />
          <rect x="20" y="18" width="7" height="17" fill="#0F172A" />
          <rect x="30" y="22" width="6" height="13" fill="#1E293B" />
          <polygon points="24,8 29,21 24,18 19,21" fill="#FACC15" />
          <path d="M12 20L24 14L36 20" stroke="#F87171" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
      );

    case 'militaryWave':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7C2D12" />
          <circle cx="24" cy="24" r="20" fill="#C2410C" />
          {/* Strike Fighter Jet & Missile Trail */}
          <polygon points="24,10 28,22 37,27 27,27 26,35 24,33 22,35 21,27 11,27 20,22" fill="#F8FAFC" />
          <circle cx="24" cy="20" r="2" fill="#EF4444" />
        </>
      );

    case 'aiRobot':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E293B" />
          <circle cx="24" cy="24" r="20" fill="#334155" />
          {/* Hunter Mecha Head & Crimson Visor */}
          <rect x="13" y="15" width="22" height="18" rx="4" fill="#94A3B8" />
          <rect x="16" y="20" width="16" height="5" rx="2" fill="#0F172A" />
          <rect x="18" y="21.5" width="12" height="2" rx="1" fill="#EF4444" />
          <line x1="24" y1="10" x2="24" y2="15" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="24" cy="10" r="2" fill="#38BDF8" />
          <rect x="18" y="28" width="12" height="2.4" rx="1" fill="#475569" />
        </>
      );

    case 'mutantRival':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#581C87" />
          <circle cx="24" cy="24" r="20" fill="#86198F" />
          {/* Glowing Eyes & Energy Claws */}
          <path d="M12 16L19 23L12 31M36 16L29 23L36 31" stroke="#F43F5E" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <polygon points="17,22 22,24 18,26" fill="#FEF08A" />
          <polygon points="31,22 26,24 30,26" fill="#FEF08A" />
          <path d="M20 31Q24 28 28 31" stroke="#FDE047" strokeWidth="2" fill="none" />
        </>
      );

    case 'combatBlast':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9F1239" />
          <circle cx="24" cy="24" r="20" fill="#E11D48" />
          {/* Energy Nova Blast */}
          <polygon points="24,9 27,19 37,16 30,24 37,32 27,29 24,39 21,29 11,32 18,24 11,16 21,19" fill="#FDE047" />
          <circle cx="24" cy="24" r="5" fill="#FFFFFF" />
        </>
      );

    case 'combatBarrier':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" />
          {/* Psychic Hex Forcefield */}
          <polygon points="24,10 35,16.5 35,31.5 24,38 13,31.5 13,16.5" fill="#BAE6FD" opacity="0.35" stroke="#FFFFFF" strokeWidth="2.5" />
          <polygon points="24,16 30,19.5 30,28.5 24,32 18,28.5 18,19.5" fill="#E0F2FE" opacity="0.7" />
        </>
      );

    case 'combatOverdrive':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7E22CE" />
          <circle cx="24" cy="24" r="20" fill="#A855F7" />
          {/* Lightning Surge Bolt */}
          <polygon points="27,9 14,25 23,25 20,39 34,21 25,21" fill="#FACC15" stroke="#FEF9C3" strokeWidth="1.2" />
        </>
      );

    case 'combatEmp':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#06B6D4" />
          {/* EMP Pulse Rings */}
          <circle cx="24" cy="24" r="13" stroke="#CFFAFE" strokeWidth="2" strokeDasharray="4 3" fill="none" />
          <circle cx="24" cy="24" r="8" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
          <circle cx="24" cy="24" r="3.5" fill="#F43F5E" />
        </>
      );

    case 'containmentBreakout':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7F1D1D" />
          <circle cx="24" cy="24" r="20" fill="#991B1B" />
          {/* Shattered Containment Bars */}
          <line x1="15" y1="11" x2="15" y2="37" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
          <line x1="33" y1="11" x2="33" y2="37" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 11V19M24 29V37" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
          <polygon points="24,18 28,24 24,30 20,24" fill="#F43F5E" />
          <path d="M18 24L13 22M30 24L35 22" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case 'courtroom':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#78350F" />
          <circle cx="24" cy="24" r="20" fill="#B45309" />
          {/* Gavel & Sound Block */}
          <rect x="14" y="32" width="20" height="4.5" rx="2" fill="#FDE68A" />
          <g transform="rotate(-35 24 21)">
            <rect x="17" y="13" width="14" height="7" rx="2" fill="#FEF3C7" stroke="#78350F" strokeWidth="1" />
            <rect x="22.2" y="20" width="3.6" height="14" rx="1.5" fill="#F59E0B" />
          </g>
        </>
      );

    case 'prisonEscape':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E293B" />
          <circle cx="24" cy="24" r="20" fill="#334155" />
          {/* Cell Bars & Flashlight Beam */}
          <polygon points="24,36 12,13 36,13" fill="#FDE047" opacity="0.28" />
          <line x1="15" y1="10" x2="15" y2="38" stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="33" y1="10" x2="33" y2="38" stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M24 10V17M24 31V38" stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="24" cy="24" r="5" fill="#22C55E" />
          <path d="M22 24L25 21M22 24L25 27M22 24H27" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'prisonGang':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#450A0A" />
          <circle cx="24" cy="24" r="20" fill="#7F1D1D" />
          {/* Iron Knuckle Shield */}
          <path d="M24 10L36 15V25C36 32 30 37 24 39C18 37 12 32 12 25V15L24 10Z" fill="#1E293B" stroke="#F87171" strokeWidth="2" />
          <circle cx="19" cy="23" r="2.2" fill="#FCA5A5" />
          <circle cx="24" cy="21" r="2.2" fill="#FCA5A5" />
          <circle cx="29" cy="23" r="2.2" fill="#FCA5A5" />
          <rect x="18" y="27" width="12" height="3.5" rx="1.7" fill="#F87171" />
        </>
      );

    case 'contraband':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#3F6212" />
          <circle cx="24" cy="24" r="20" fill="#4D7C0F" />
          {/* Smuggled Crate & Cash */}
          <rect x="12" y="18" width="24" height="17" rx="3" fill="#92400E" stroke="#FDE68A" strokeWidth="1.5" />
          <line x1="12" y1="24" x2="36" y2="24" stroke="#FDE68A" strokeWidth="1.5" />
          <rect x="18" y="12" width="12" height="8" rx="1.5" fill="#4ADE80" stroke="#166534" strokeWidth="1.2" />
          <circle cx="24" cy="16" r="2" fill="#166534" />
        </>
      );

    case 'expunge':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" />
          {/* Sealed Legal Paper with Check */}
          <rect x="14" y="10" width="20" height="26" rx="3" fill="#FFFFFF" />
          <line x1="18" y1="16" x2="30" y2="16" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="18" y1="21" x2="27" y2="21" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="30" cy="30" r="6.5" fill="#16A34A" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M27.3 30L29.2 31.9L32.8 28.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case 'intelligence':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#1E293B" />
          {/* Agency Radar Eye */}
          <path d="M10 24C13.5 17 18.5 14 24 14C29.5 14 34.5 17 38 24C34.5 31 29.5 34 24 34C18.5 34 13.5 31 10 24Z" fill="#0284C7" stroke="#38BDF8" strokeWidth="1.8" />
          <circle cx="24" cy="24" r="5.5" fill="#0F172A" stroke="#7DD3FC" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="2.2" fill="#38BDF8" />
        </>
      );

    case 'blackBudget':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#18181B" />
          <circle cx="24" cy="24" r="20" fill="#27272A" />
          {/* Classified Briefcase */}
          <rect x="11" y="16" width="26" height="18" rx="3" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.8" />
          <path d="M19 16V13C19 11.8 20 11 21 11H27C28 11 29 11.8 29 13V16" stroke="#F59E0B" strokeWidth="2" fill="none" />
          <circle cx="24" cy="25" r="4" fill="#F59E0B" />
          <text x="24" y="27.2" textAnchor="middle" fill="#18181B" fontSize="6.5" fontWeight="900">$</text>
        </>
      );

    case 'tutor':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4338CA" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" />
          {/* Open Textbook + Gold Star */}
          <path d="M11 17C15 15 20 16 24 19C28 16 33 15 37 17V33C33 31 28 32 24 35C20 32 15 31 11 33V17Z" fill="#FFFFFF" />
          <line x1="24" y1="19" x2="24" y2="35" stroke="#6366F1" strokeWidth="1.6" />
          <polygon points="24,8 25.6,12 29.8,12.2 26.5,14.8 27.6,18.8 24,16.5 20.4,18.8 21.5,14.8 18.2,12.2 22.4,12" fill="#FACC15" />
        </>
      );

    case 'prenup':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9D174D" />
          <circle cx="24" cy="24" r="20" fill="#DB2777" />
          {/* Contract & Golden Ring */}
          <rect x="13" y="11" width="18" height="24" rx="2.5" fill="#FFF1F2" />
          <line x1="16" y1="17" x2="27" y2="17" stroke="#9D174D" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="16" y1="22" x2="25" y2="22" stroke="#9D174D" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="31" cy="30" r="6" fill="none" stroke="#FDE047" strokeWidth="2.8" />
          <polygon points="31,21.5 33.5,24.5 28.5,24.5" fill="#BAE6FD" />
        </>
      );

    case 'willDoc':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4C1D95" />
          <circle cx="24" cy="24" r="20" fill="#7C3AED" />
          {/* Scroll & Wax Seal */}
          <rect x="13" y="11" width="22" height="26" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <line x1="17" y1="17" x2="31" y2="17" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="17" y1="22" x2="29" y2="22" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="29" cy="31" r="5" fill="#DC2626" stroke="#FCA5A5" strokeWidth="1.2" />
        </>
      );

    case 'philanthropy':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#047857" />
          <circle cx="24" cy="24" r="20" fill="#10B981" />
          {/* Heart in Laurel */}
          <path d="M24 34C24 34 13 27.5 13 19.5C13 15.8 15.8 13 19.2 13C21.3 13 23.1 14.1 24 15.7C24.9 14.1 26.7 13 28.8 13C32.2 13 35 15.8 35 19.5C35 27.5 24 34 24 34Z" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M24 20V27M20.5 23.5H27.5" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case 'lobbying':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E3A8A" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" />
          {/* Capitol Dome & Pillars */}
          <path d="M16 20C16 15.5 19.5 12 24 12C28.5 12 32 15.5 32 20H16Z" fill="#FDE047" />
          <rect x="13" y="20" width="22" height="3" rx="1" fill="#FFFFFF" />
          <rect x="15" y="23" width="3" height="10" fill="#DBEAFE" />
          <rect x="22.5" y="23" width="3" height="10" fill="#DBEAFE" />
          <rect x="30" y="23" width="3" height="10" fill="#DBEAFE" />
          <rect x="12" y="33" width="24" height="3.5" rx="1" fill="#FFFFFF" />
        </>
      );

    case 'megaproject':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0C4A6E" />
          <circle cx="24" cy="24" r="20" fill="#0284C7" />
          {/* Orbital Ring & Fusion Core */}
          <ellipse cx="24" cy="24" rx="15" ry="6" transform="rotate(-24 24 24)" fill="none" stroke="#BAE6FD" strokeWidth="2.2" />
          <ellipse cx="24" cy="24" rx="15" ry="6" transform="rotate(24 24 24)" fill="none" stroke="#FDE047" strokeWidth="2.2" />
          <circle cx="24" cy="24" r="5.5" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.5" />
        </>
      );

    case 'stress':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9A3412" />
          <circle cx="24" cy="24" r="20" fill="#EA580C" />
          {/* Pulse Bolt in Gauge */}
          <path d="M13 28A11 11 0 1 1 35 28" fill="none" stroke="#FED7AA" strokeWidth="3" strokeLinecap="round" />
          <polygon points="26,14 19,25 24,25 22,34 30,22 25,22" fill="#FEF08A" />
        </>
      );

    case 'clinicPublic':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" />
          <rect x="20" y="12" width="8" height="24" rx="2" fill="#FFFFFF" />
          <rect x="12" y="20" width="24" height="8" rx="2" fill="#FFFFFF" />
        </>
      );

    case 'clinicPrivate':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" />
          <rect x="13" y="13" width="22" height="22" rx="5" fill="#FFFFFF" />
          <rect x="21.5" y="16.5" width="5" height="15" rx="1.5" fill="#2563EB" />
          <rect x="16.5" y="21.5" width="15" height="5" rx="1.5" fill="#2563EB" />
        </>
      );

    case 'clinicVip':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#854D0E" />
          <circle cx="24" cy="24" r="20" fill="#EAB308" />
          <path d="M24 10L35 15V24C35 31 29.5 36.5 24 38.5C18.5 36.5 13 31 13 24V15L24 10Z" fill="#1E293B" stroke="#FEF08A" strokeWidth="1.8" />
          <rect x="22" y="17" width="4" height="14" rx="1.2" fill="#FACC15" />
          <rect x="17" y="22" width="14" height="4" rx="1.2" fill="#FACC15" />
        </>
      );

    case 'worldCrisis':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" />
          {/* Globe with Alert Triangle */}
          <circle cx="24" cy="24" r="12" fill="none" stroke="#FECACA" strokeWidth="1.8" />
          <ellipse cx="24" cy="24" rx="6" ry="12" fill="none" stroke="#FECACA" strokeWidth="1.5" />
          <line x1="12" y1="24" x2="36" y2="24" stroke="#FECACA" strokeWidth="1.5" />
          <polygon points="24,14 33,31 15,31" fill="#FACC15" stroke="#7F1D1D" strokeWidth="1.5" />
          <line x1="24" y1="20" x2="24" y2="25.5" stroke="#7F1D1D" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="24" cy="28.5" r="1.2" fill="#7F1D1D" />
        </>
      );

    case 'vaultHack':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#064E3B" />
          <circle cx="24" cy="24" r="20" fill="#059669" />
          {/* Encrypted Matrix Terminal */}
          <rect x="11" y="13" width="26" height="22" rx="3" fill="#022C22" stroke="#6EE7B7" strokeWidth="1.6" />
          <circle cx="17" cy="20" r="2.2" fill="#34D399" />
          <circle cx="24" cy="20" r="2.2" fill="#FACC15" />
          <circle cx="31" cy="20" r="2.2" fill="#34D399" />
          <rect x="15" y="26" width="18" height="4" rx="1.5" fill="#10B981" />
        </>
      );

    case 'timingStrike':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7C2D12" />
          <circle cx="24" cy="24" r="20" fill="#EA580C" />
          {/* Precision Target Bar */}
          <rect x="10" y="20" width="28" height="8" rx="4" fill="#1E293B" stroke="#FED7AA" strokeWidth="1.5" />
          <rect x="20" y="21" width="8" height="6" rx="2" fill="#22C55E" />
          <line x1="24" y1="13" x2="24" y2="35" stroke="#FDE047" strokeWidth="2.6" strokeLinecap="round" />
        </>
      );

    case 'tickerRush':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E1B4B" />
          <circle cx="24" cy="24" r="20" fill="#4F46E5" />
          {/* Candlestick Chart Rush */}
          <path d="M11 31L18 24L24 27L34 15" fill="none" stroke="#4ADE80" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="35,14 29,15 34,20" fill="#4ADE80" />
          <rect x="14" y="28" width="3" height="6" rx="1" fill="#F87171" />
          <rect x="22" y="25" width="3" height="9" rx="1" fill="#34D399" />
          <rect x="30" y="19" width="3" height="15" rx="1" fill="#34D399" />
        </>
      );

    case 'diplomacyTug':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#312E81" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" />
          {/* Leverage Balance Arrows */}
          <rect x="10" y="21" width="28" height="6" rx="3" fill="#1E1B4B" />
          <rect x="21" y="19" width="6" height="10" rx="2" fill="#FACC15" />
          <path d="M13 15L19 15M13 15L16 12M13 15L16 18" stroke="#FCA5A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M35 33L29 33M35 33L32 30M35 33L32 36" stroke="#86EFAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'injectCapital':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#047857" />
          <circle cx="24" cy="24" r="20" fill="#10B981" />
          {/* Corporate Tower */}
          <rect x="15" y="18" width="18" height="18" rx="2" fill="#0F172A" />
          <rect x="18" y="22" width="3.5" height="3.5" rx="0.6" fill="#38BDF8" />
          <rect x="26.5" y="22" width="3.5" height="3.5" rx="0.6" fill="#38BDF8" />
          <rect x="18" y="28" width="3.5" height="3.5" rx="0.6" fill="#38BDF8" />
          <rect x="26.5" y="28" width="3.5" height="3.5" rx="0.6" fill="#38BDF8" />
          <rect x="22.3" y="30" width="3.4" height="6" rx="0.6" fill="#FACC15" />
          {/* Gold Coin Flowing Into Tower */}
          <circle cx="24" cy="12" r="5.5" fill="#FACC15" stroke="#92400E" strokeWidth="1.4" />
          <path d="M24 9.2V14.8M22.2 11.1C22.2 10.3 23 9.9 24 9.9C25 9.9 25.8 10.3 25.8 11.1C25.8 12.1 22.2 11.9 22.2 13C22.2 13.8 23 14.2 24 14.2C25 14.2 25.8 13.8 25.8 13" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M24 17.5L21 20.5H27L24 17.5Z" fill="#FEF08A" />
        </>
      );

    case 'foundStartup':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4338CA" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" />
          {/* Rocket Body & Flame */}
          <path d="M24 9C29.5 13 31 19 30 26H18C17 19 18.5 13 24 9Z" fill="#FFFFFF" />
          <path d="M24 9C26.5 11.2 28 13.6 28.8 16H19.2C20 13.6 21.5 11.2 24 9Z" fill="#F43F5E" />
          <circle cx="24" cy="20" r="3" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="1.4" />
          <path d="M18 22L13 27.5L18.2 26.5Z" fill="#FB923C" />
          <path d="M30 22L35 27.5L29.8 26.5Z" fill="#FB923C" />
          {/* Spark Lightbulb Flame */}
          <path d="M20.5 27H27.5L24 37L20.5 27Z" fill="#FACC15" />
          <path d="M22.2 27.5H25.8L24 33.5L22.2 27.5Z" fill="#FEF08A" />
        </>
      );

    case 'buyoutCompany':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          {/* Gold Executive Briefcase */}
          <rect x="11" y="17" width="26" height="19" rx="3.5" fill="#78350F" />
          <rect x="12.5" y="18.5" width="23" height="8" rx="2.5" fill="#FDE047" />
          <path d="M19 17V14.5C19 13.4 19.9 12.5 21 12.5H27C28.1 12.5 29 13.4 29 14.5V17" stroke="#FEF9C3" strokeWidth="2.4" fill="none" />
          {/* Handshake Deal Emblem */}
          <rect x="21" y="24" width="6" height="4.5" rx="1.2" fill="#FFFFFF" stroke="#92400E" strokeWidth="1.2" />
          <path d="M16 31.5L21 28.5L24 30.5L27 28.5L32 31.5" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case 'saveSlots':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" />
          {/* 3 Stacked Save Slot Cards */}
          <rect x="12" y="12" width="24" height="6.5" rx="2" fill="#FFFFFF" />
          <circle cx="16" cy="15.25" r="1.5" fill="#10B981" />
          <rect x="20" y="14.2" width="12" height="2" rx="1" fill="#0369A1" />
          <rect x="12" y="20.75" width="24" height="6.5" rx="2" fill="#E0F2FE" />
          <circle cx="16" cy="24" r="1.5" fill="#F59E0B" />
          <rect x="20" y="23" width="12" height="2" rx="1" fill="#0284C7" />
          <rect x="12" y="29.5" width="24" height="6.5" rx="2" fill="#BAE6FD" />
          <circle cx="16" cy="32.75" r="1.5" fill="#6366F1" />
          <rect x="20" y="31.7" width="12" height="2" rx="1" fill="#0284C7" />
        </>
      );

    case 'ribbonGallery':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9333EA" />
          <circle cx="24" cy="24" r="20" fill="#A855F7" />
          {/* Ribbon Tails */}
          <polygon points="18,26 14,38 20,35 23,38 23,26" fill="#F43F5E" />
          <polygon points="30,26 34,38 28,35 25,38 25,26" fill="#E11D48" />
          {/* Golden Rosette Medal */}
          <circle cx="24" cy="20" r="9.5" fill="#FACC15" stroke="#FEF08A" strokeWidth="1.6" />
          <circle cx="24" cy="20" r="6.2" fill="#F59E0B" />
          <polygon points="24,14.5 25.7,18.2 29.7,18.7 26.7,21.4 27.5,25.3 24,23.3 20.5,25.3 21.3,21.4 18.3,18.7 22.3,18.2" fill="#FFFFFF" />
        </>
      );

    case 'worldNews':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#1E293B" />
          {/* Globe & Signal Waves */}
          <circle cx="24" cy="24" r="10.5" fill="#0284C7" stroke="#38BDF8" strokeWidth="1.5" />
          <ellipse cx="24" cy="24" rx="5.2" ry="10.5" fill="none" stroke="#BAE6FD" strokeWidth="1.3" />
          <line x1="13.8" y1="24" x2="34.2" y2="24" stroke="#BAE6FD" strokeWidth="1.3" />
          <line x1="15.8" y1="18.5" x2="32.2" y2="18.5" stroke="#BAE6FD" strokeWidth="1.1" />
          <line x1="15.8" y1="29.5" x2="32.2" y2="29.5" stroke="#BAE6FD" strokeWidth="1.1" />
          <circle cx="34.5" cy="14" r="3.4" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.2" />
        </>
      );

    case 'autoResolve':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0D9488" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" />
          {/* Fast-Forward Lightning Emblem */}
          <polygon points="13,16 24,24 13,32" fill="#FFFFFF" />
          <polygon points="24,16 35,24 24,32" fill="#FDE047" />
          <circle cx="34" cy="14" r="2.2" fill="#CCFBF1" />
        </>
      );

    case 'productLaunch':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" />
          <rect x="13" y="15" width="22" height="17" rx="3.5" fill="#0F172A" stroke="#BAE6FD" strokeWidth="1.5" />
          <polygon points="24,18 28,24 25.5,24 25.5,29 22.5,29 22.5,24 20,24" fill="#FACC15" />
          <circle cx="33" cy="13" r="3" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.2" />
        </>
      );

    case 'diplomacyMatrix':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" />
          <circle cx="24" cy="24" r="10.5" fill="#0F172A" stroke="#99F6E4" strokeWidth="1.5" />
          <ellipse cx="24" cy="24" rx="5" ry="10.5" fill="none" stroke="#5EEAD4" strokeWidth="1.4" />
          <line x1="13.5" y1="24" x2="34.5" y2="24" stroke="#5EEAD4" strokeWidth="1.4" />
          <circle cx="17" cy="17" r="2.2" fill="#FACC15" />
          <circle cx="31" cy="31" r="2.2" fill="#34D399" />
        </>
      );

    case 'sanctions':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#D97706" />
          <circle cx="24" cy="24" r="11" fill="#78350F" stroke="#FDE68A" strokeWidth="2" />
          <line x1="16" y1="16" x2="32" y2="32" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          <text x="24" y="28" textAnchor="middle" fill="#FEF3C7" fontSize="13" fontWeight="900">$</text>
        </>
      );

    case 'cyberWar':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#312E81" />
          <circle cx="24" cy="24" r="20" fill="#4338CA" />
          <rect x="13" y="14" width="22" height="16" rx="2.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M17 20L21 23L17 26" stroke="#22C55E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <line x1="23" y1="26" x2="30" y2="26" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="19" y="32" width="10" height="3" rx="1.2" fill="#94A3B8" />
        </>
      );

    case 'defcon':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" />
          <circle cx="24" cy="24" r="12" fill="#18181B" stroke="#FACC15" strokeWidth="2" />
          <path d="M24 24L18 14A11 11 0 0 1 30 14Z" fill="#FACC15" />
          <path d="M24 24L35 24A11 11 0 0 1 29.5 33.5Z" fill="#FACC15" />
          <path d="M24 24L18.5 33.5A11 11 0 0 1 13 24Z" fill="#FACC15" />
          <circle cx="24" cy="24" r="3.2" fill="#EF4444" stroke="#18181B" strokeWidth="1.5" />
        </>
      );

    case 'cabal':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E1B4B" />
          <circle cx="24" cy="24" r="20" fill="#0F172A" />
          <polygon points="24,10 37,34 11,34" fill="none" stroke="#FACC15" strokeWidth="2.4" strokeLinejoin="round" />
          <ellipse cx="24" cy="25" rx="6.5" ry="3.8" fill="#FEF08A" />
          <circle cx="24" cy="25" r="2.2" fill="#1E1B4B" />
          <circle cx="24" cy="25" r="0.9" fill="#F59E0B" />
        </>
      );

    case 'marketRig':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#065F46" />
          <circle cx="24" cy="24" r="20" fill="#047857" />
          <polyline points="12,30 19,21 25,26 35,14" fill="none" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="35,14 35,20 29,14" fill="#FACC15" />
          <circle cx="19" cy="21" r="2" fill="#FFFFFF" />
          <circle cx="25" cy="26" r="2" fill="#FFFFFF" />
        </>
      );

    case 'proxyWar':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7F1D1D" />
          <circle cx="24" cy="24" r="20" fill="#991B1B" />
          <circle cx="24" cy="24" r="10.5" fill="none" stroke="#FCA5A5" strokeWidth="1.8" />
          <line x1="24" y1="11" x2="24" y2="37" stroke="#FDE047" strokeWidth="1.8" />
          <line x1="11" y1="24" x2="37" y2="24" stroke="#FDE047" strokeWidth="1.8" />
          <circle cx="24" cy="24" r="3" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.3" />
        </>
      );

    case 'projectChimera':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#581C87" />
          <circle cx="24" cy="24" r="20" fill="#7E22CE" />
          <path d="M16 14C20 18 28 22 32 26M32 14C28 18 20 22 16 26M16 26C20 30 28 32 32 36M32 26C28 30 20 32 16 36" stroke="#E9D5FF" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="24" r="3.5" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1.2" />
        </>
      );

    case 'blackMarket':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#18181B" />
          <circle cx="24" cy="24" r="20" fill="#27272A" />
          {/* Auction Gavel */}
          <rect x="15" y="13" width="12" height="7" rx="2" transform="rotate(-35 21 16.5)" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.2" />
          <line x1="23" y1="20" x2="34" y2="32" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="13" y="32" width="16" height="4" rx="1.5" fill="#71717A" />
        </>
      );

    case 'mutagenSerum':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#881337" />
          <circle cx="24" cy="24" r="20" fill="#BE123C" />
          <rect x="19" y="12" width="10" height="3.5" rx="1.5" fill="#E4E4E7" />
          <rect x="18" y="16" width="12" height="19" rx="4" fill="#18181B" stroke="#F472B6" strokeWidth="1.6" />
          <rect x="19.5" y="23" width="9" height="10.5" rx="2.5" fill="#EC4899" />
          <circle cx="22.5" cy="26.5" r="1.4" fill="#FFFFFF" />
          <circle cx="26" cy="29.5" r="1.1" fill="#FBCFE8" />
        </>
      );

    case 'blackmailDossier':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#334155" />
          <circle cx="24" cy="24" r="20" fill="#475569" />
          <rect x="14" y="12" width="20" height="24" rx="2.5" fill="#FEF3C7" />
          <rect x="17" y="16" width="14" height="3" rx="1" fill="#DC2626" />
          <rect x="17" y="22" width="12" height="2.2" rx="1" fill="#0F172A" />
          <rect x="17" y="26.5" width="10" height="2.2" rx="1" fill="#0F172A" />
          <circle cx="30" cy="30" r="4" fill="#B91C1C" stroke="#FFFFFF" strokeWidth="1.2" />
        </>
      );

    case 'militaryPrototype':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#14532D" />
          <circle cx="24" cy="24" r="20" fill="#166534" />
          <polygon points="24,10 35,17 32,33 24,38 16,33 13,17" fill="#0F172A" stroke="#4ADE80" strokeWidth="1.8" />
          <polygon points="24,16 29,24 24,32 19,24" fill="#22C55E" />
          <circle cx="24" cy="24" r="2.2" fill="#FFFFFF" />
        </>
      );

    case 'biographyChart':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0284C7" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" />
          <rect x="13" y="13" width="22" height="22" rx="3" fill="#0F172A" />
          <polyline points="16,30 20,24 25,26 32,17" fill="none" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="16,26 21,21 26,22 32,20" fill="none" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="17" r="2" fill="#FFFFFF" />
        </>
      );

    case 'studyQuiz':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" />
          <rect x="14" y="12" width="20" height="24" rx="3" fill="#FFFFFF" />
          <path d="M21 19C21 16.8 22.8 15.5 24.5 15.5C26.5 15.5 27.8 16.8 27.8 18.4C27.8 20.1 25.5 20.8 24.5 22.2V24" fill="none" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="24.5" cy="27.2" r="1.4" fill="#F59E0B" />
          <circle cx="33" cy="32" r="4.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.4" />
          <polyline points="31,32 32.5,33.5 35,30.5" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'giftedSchool':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4338CA" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" />
          <polygon points="24,10 27.6,17.8 36,18.9 29.8,24.8 31.4,33.2 24,29.1 16.6,33.2 18.2,24.8 12,18.9 20.4,17.8" fill="#FACC15" stroke="#FEF08A" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="24" cy="22.5" r="3.8" fill="#312E81" />
          <rect x="16" y="34" width="16" height="3.2" rx="1.6" fill="#E0E7FF" />
        </>
      );

    case 'boardingSchool':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#1E293B" />
          <polygon points="24,11 36,18 12,18" fill="#F59E0B" />
          <rect x="14" y="18" width="20" height="15" fill="#F8FAFC" rx="1" />
          <rect x="16.5" y="20" width="3" height="11" fill="#334155" />
          <rect x="22.5" y="20" width="3" height="11" fill="#334155" />
          <rect x="28.5" y="20" width="3" height="11" fill="#334155" />
          <rect x="12" y="33" width="24" height="3.5" rx="1.2" fill="#D97706" />
        </>
      );

    case 'highSchoolExam':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0E7490" />
          <circle cx="24" cy="24" r="20" fill="#06B6D4" />
          <rect x="13" y="12" width="18" height="24" rx="2.5" fill="#FFFFFF" />
          <rect x="16" y="16" width="12" height="2.4" rx="1" fill="#0E7490" />
          <rect x="16" y="20.5" width="9" height="2.2" rx="1" fill="#94A3B8" />
          <rect x="16" y="25" width="11" height="2.2" rx="1" fill="#94A3B8" />
          <path d="M29 29L35.5 22.5L37.5 24.5L31 31L28 32Z" fill="#F59E0B" stroke="#78350F" strokeWidth="0.9" />
        </>
      );

    case 'doubleMajor':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#6D28D9" />
          <circle cx="24" cy="24" r="20" fill="#8B5CF6" />
          <rect x="12" y="15" width="11.5" height="18" rx="2" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.4" />
          <rect x="24.5" y="15" width="11.5" height="18" rx="2" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.4" />
          <line x1="15" y1="20" x2="21" y2="20" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="27" y1="20" x2="33" y2="20" stroke="#1E40AF" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24" cy="14" r="4" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M22.4 14H25.6M24 12.4V15.6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </>
      );

    case 'campusResearch':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#047857" />
          <circle cx="24" cy="24" r="20" fill="#10B981" />
          <rect x="21" y="12" width="6" height="13" rx="2" transform="rotate(20 24 18)" fill="#0F172A" stroke="#A7F3D0" strokeWidth="1.4" />
          <path d="M16 32C16 26.5 20 23 25 23" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="14" y="32" width="20" height="3.5" rx="1.5" fill="#ECFDF5" />
          <circle cx="29" cy="27" r="3" fill="#FACC15" />
        </>
      );

    case 'workStudy':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          <rect x="13" y="18" width="22" height="15" rx="3" fill="#78350F" stroke="#FEF3C7" strokeWidth="1.4" />
          <path d="M19 18V15.5C19 14.4 19.9 13.5 21 13.5H27C28.1 13.5 29 14.4 29 15.5V18" fill="none" stroke="#FEF3C7" strokeWidth="2" />
          <circle cx="24" cy="25.5" r="4.8" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.2" />
          <text x="24" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="900">$</text>
        </>
      );

    case 'cheatExam':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" />
          <rect x="13" y="13" width="22" height="22" rx="3" fill="#FEF2F2" />
          <line x1="17" y1="18" x2="29" y2="18" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="17" y1="23" x2="27" y2="23" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 18L30 30M30 18L18 30" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
        </>
      );

    case 'studyExchange':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" />
          <circle cx="24" cy="25" r="10.5" fill="#0C4A6E" stroke="#CCFBF1" strokeWidth="1.6" />
          <ellipse cx="24" cy="25" rx="4.5" ry="10.5" fill="none" stroke="#5EEAD4" strokeWidth="1.4" />
          <line x1="13.5" y1="25" x2="34.5" y2="25" stroke="#5EEAD4" strokeWidth="1.4" />
          <polygon points="32,12 36,16 30,17 28,21 26,16 21,15 26,13" fill="#FACC15" />
        </>
      );

    case 'postgrad':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#312E81" />
          <circle cx="24" cy="24" r="20" fill="#4338CA" />
          <polygon points="24,11 37,18 24,25 11,18" fill="#FACC15" stroke="#FEF08A" strokeWidth="1.2" />
          <path d="M16 21V29C16 31.5 19.6 33.5 24 33.5C28.4 33.5 32 31.5 32 29V21" fill="#1E1B4B" stroke="#C7D2FE" strokeWidth="1.4" />
          <line x1="34" y1="19" x2="34" y2="29" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="34" cy="30" r="2" fill="#FACC15" />
        </>
      );

    case 'phdDefense':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#581C87" />
          <circle cx="24" cy="24" r="20" fill="#7E22CE" />
          <circle cx="15" cy="18" r="3" fill="#FDE047" />
          <circle cx="24" cy="16" r="3.4" fill="#FFFFFF" />
          <circle cx="33" cy="18" r="3" fill="#FDE047" />
          <rect x="12" y="23" width="24" height="11" rx="2.5" fill="#1E1B4B" stroke="#E9D5FF" strokeWidth="1.4" />
          <rect x="16" y="27" width="16" height="3" rx="1.2" fill="#34D399" />
        </>
      );

    case 'languageCert':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0284C7" />
          <rect x="12" y="14" width="18" height="13" rx="3.5" fill="#FFFFFF" />
          <polygon points="17,27 21,27 16,32" fill="#FFFFFF" />
          <text x="21" y="23" textAnchor="middle" fill="#0369A1" fontSize="9.5" fontWeight="900">A文</text>
          <circle cx="32" cy="31" r="5" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.4" />
          <polyline points="29.8,31 31.4,32.6 34.4,29.5" fill="none" stroke="#0F172A" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );

    case 'licenseCert':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#1E3A8A" />
          <rect x="12" y="14" width="24" height="19" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.6" />
          <line x1="16" y1="20" x2="26" y2="20" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="16" y1="25" x2="24" y2="25" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="30.5" cy="26.5" r="4.5" fill="#DC2626" stroke="#FACC15" strokeWidth="1.4" />
          <polygon points="28.5,31 30.5,36 32.5,31" fill="#FACC15" />
        </>
      );

    case 'publication':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#065F46" />
          <circle cx="24" cy="24" r="20" fill="#059669" />
          <rect x="14" y="12" width="20" height="24" rx="2.5" fill="#FFFFFF" />
          <rect x="17" y="16" width="14" height="3.5" rx="1" fill="#059669" />
          <line x1="17" y1="22.5" x2="31" y2="22.5" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="17" y1="26.5" x2="29" y2="26.5" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="32" cy="31" r="4.5" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="32" cy="31" r="1.8" fill="#065F46" />
        </>
      );

    case 'alumniNetwork':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#C2410C" />
          <circle cx="24" cy="24" r="20" fill="#EA580C" />
          <line x1="16" y1="28" x2="24" y2="16" stroke="#FED7AA" strokeWidth="2.2" />
          <line x1="32" y1="28" x2="24" y2="16" stroke="#FED7AA" strokeWidth="2.2" />
          <line x1="16" y1="28" x2="32" y2="28" stroke="#FED7AA" strokeWidth="2.2" />
          <circle cx="24" cy="16" r="4.2" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="16" cy="28" r="3.8" fill="#FFFFFF" />
          <circle cx="32" cy="28" r="3.8" fill="#FFFFFF" />
        </>
      );

    case 'rentRoom':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#475569" />
          <circle cx="24" cy="24" r="20" fill="#64748B" />
          <rect x="13" y="15" width="22" height="20" rx="2.5" fill="#F8FAFC" stroke="#334155" strokeWidth="1.4" />
          <rect x="16" y="24" width="16" height="6" rx="1.5" fill="#38BDF8" />
          <rect x="16" y="21" width="6" height="3.5" rx="1" fill="#FEF08A" />
          <rect x="26" y="17" width="6" height="4.5" rx="1" fill="#CBD5E1" />
        </>
      );

    case 'rentStudio':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" />
          <rect x="14" y="13" width="20" height="23" rx="2.5" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.4" />
          <rect x="18" y="17" width="5" height="5" rx="1" fill="#38BDF8" />
          <rect x="25" y="17" width="5" height="5" rx="1" fill="#38BDF8" />
          <rect x="21" y="27" width="6" height="9" rx="1" fill="#0F766E" />
          <circle cx="25.5" cy="31.5" r="1" fill="#FACC15" />
        </>
      );

    case 'rentApartment':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" />
          <rect x="13" y="11" width="22" height="25" rx="2.5" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.4" />
          <rect x="16" y="14" width="4" height="4" rx="0.8" fill="#60A5FA" />
          <rect x="22" y="14" width="4" height="4" rx="0.8" fill="#60A5FA" />
          <rect x="28" y="14" width="4" height="4" rx="0.8" fill="#60A5FA" />
          <rect x="16" y="20" width="4" height="4" rx="0.8" fill="#FACC15" />
          <rect x="22" y="20" width="4" height="4" rx="0.8" fill="#60A5FA" />
          <rect x="28" y="20" width="4" height="4" rx="0.8" fill="#60A5FA" />
          <rect x="20.5" y="27" width="7" height="9" rx="1" fill="#1E40AF" />
        </>
      );

    case 'rentTownhouse':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#047857" />
          <circle cx="24" cy="24" r="20" fill="#10B981" />
          <polygon points="24,10 37,20 11,20" fill="#FEF08A" stroke="#065F46" strokeWidth="1.4" />
          <rect x="14" y="20" width="20" height="16" rx="1.5" fill="#FFFFFF" stroke="#065F46" strokeWidth="1.3" />
          <rect x="17" y="23" width="5" height="5" rx="1" fill="#38BDF8" />
          <rect x="25" y="26" width="6" height="10" rx="1" fill="#059669" />
          <circle cx="29.5" cy="31" r="1" fill="#FACC15" />
        </>
      );

    case 'rentPenthouse':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4338CA" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" />
          <polygon points="24,9 33,15 33,36 15,36 15,15" fill="#1E1B4B" stroke="#E0E7FF" strokeWidth="1.4" />
          <rect x="18" y="17" width="12" height="5" rx="1" fill="#38BDF8" />
          <rect x="18" y="24" width="12" height="4.5" rx="1" fill="#FDE047" />
          <rect x="21" y="30" width="6" height="6" rx="0.8" fill="#A5B4FC" />
          <circle cx="35" cy="13" r="2.2" fill="#FACC15" />
        </>
      );

    case 'rentMansion':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#92400E" />
          <circle cx="24" cy="24" r="20" fill="#D97706" />
          <polygon points="24,10 38,19 10,19" fill="#FEF08A" stroke="#78350F" strokeWidth="1.4" />
          <rect x="12" y="19" width="24" height="16" rx="1.5" fill="#FFFBEB" stroke="#78350F" strokeWidth="1.4" />
          <rect x="15" y="21" width="3" height="12" fill="#F59E0B" />
          <rect x="30" y="21" width="3" height="12" fill="#F59E0B" />
          <path d="M21 35V26C21 24.3 22.3 23 24 23C25.7 23 27 24.3 27 26V35Z" fill="#B45309" />
          <polygon points="24,12.5 25.2,15 28,15.3 26,17 26.5,19.5 24,18.2 21.5,19.5 22,17 20,15.3 22.8,15" fill="#D97706" />
        </>
      );

    case 'homeless':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7F1D1D" />
          <circle cx="24" cy="24" r="20" fill="#B91C1C" />
          <polygon points="24,14 35,33 13,33" fill="#475569" stroke="#FCA5A5" strokeWidth="1.5" />
          <polygon points="24,22 28,33 20,33" fill="#0F172A" />
          <path d="M14 14L12 18M20 11L18 15M32 13L30 17" stroke="#BAE6FD" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'askRent':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          <polygon points="24,11 34,19 14,19" fill="#FFFBEB" />
          <rect x="16" y="19" width="16" height="11" rx="1.5" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.2" />
          <circle cx="29" cy="30" r="6" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.4" />
          <text x="29" y="33.2" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="900">$</text>
        </>
      );

    case 'groceries':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#15803D" />
          <circle cx="24" cy="24" r="20" fill="#22C55E" />
          <path d="M13 21H35L32 34H16L13 21Z" fill="#FEF3C7" stroke="#14532D" strokeWidth="1.4" />
          <circle cx="19" cy="18" r="3.6" fill="#EF4444" />
          <circle cx="25" cy="16.5" r="3.8" fill="#F59E0B" />
          <circle cx="30" cy="18.5" r="3.2" fill="#4ADE80" stroke="#14532D" strokeWidth="1" />
          <line x1="17" y1="26" x2="31" y2="26" stroke="#D97706" strokeWidth="1.6" />
        </>
      );

    case 'internet4g':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" />
          <path d="M13 21C19 14.5 29 14.5 35 21" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M17 25.5C21 21.5 27 21.5 31 25.5" fill="none" stroke="#FEF08A" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="24" cy="31" r="3" fill="#FFFFFF" />
          <text x="24" y="13.5" textAnchor="middle" fill="#E0F2FE" fontSize="6.5" fontWeight="900">5G</text>
        </>
      );

    case 'carGas':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9A3412" />
          <circle cx="24" cy="24" r="20" fill="#EA580C" />
          <rect x="13" y="13" width="15" height="22" rx="2.5" fill="#FFF7ED" stroke="#7C2D12" strokeWidth="1.4" />
          <rect x="16" y="16" width="9" height="6" rx="1" fill="#38BDF8" />
          <path d="M28 18H32V29C32 30.8 34 31 34 29V21L31 16" fill="none" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 25C18.5 28 18.5 31 20.5 31C22.5 31 22.5 28 20.5 25Z" fill="#EF4444" />
        </>
      );

    case 'transit':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#0D9488" />
          <rect x="13" y="12" width="22" height="20" rx="4" fill="#F8FAFC" stroke="#134E4A" strokeWidth="1.5" />
          <rect x="16" y="15" width="16" height="8" rx="1.5" fill="#38BDF8" />
          <circle cx="18" cy="27.5" r="2" fill="#FACC15" />
          <circle cx="30" cy="27.5" r="2" fill="#FACC15" />
          <line x1="16" y1="35" x2="19" y2="32" stroke="#CCFBF1" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="32" y1="35" x2="29" y2="32" stroke="#CCFBF1" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case 'bulletHell':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4C0519" />
          <circle cx="24" cy="24" r="20" fill="#9F1239" />
          <circle cx="24" cy="24" r="11.5" fill="none" stroke="#FDA4AF" strokeWidth="1.8" strokeDasharray="4 2.5" />
          <polygon points="24,10 29,25 24,22 19,25" fill="#FDE047" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="15" cy="17" r="2.2" fill="#38BDF8" />
          <circle cx="33" cy="17" r="2.2" fill="#38BDF8" />
          <circle cx="14" cy="30" r="2" fill="#FB7185" />
          <circle cx="34" cy="30" r="2" fill="#FB7185" />
          <circle cx="24" cy="31" r="2.6" fill="#C084FC" />
        </>
      );

    case 'shockwave':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#3B0764" />
          <circle cx="24" cy="24" r="20" fill="#7E22CE" />
          <circle cx="24" cy="24" r="14" fill="none" stroke="#E9D5FF" strokeWidth="2" opacity="0.85" />
          <circle cx="24" cy="24" r="9" fill="none" stroke="#F43F5E" strokeWidth="2.2" />
          <polygon points="25,13 18,25 24,25 23,35 30,23 24,23" fill="#FDE047" />
        </>
      );

    case 'findLove':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#BE185D" />
          <circle cx="24" cy="24" r="20" fill="#EC4899" />
          <circle cx="21" cy="21" r="9" fill="#FDF2F8" stroke="#9D174D" strokeWidth="1.6" />
          <path d="M21 25.5C21 25.5 16 22.2 16 19.2C16 17.6 17.3 16.5 18.8 16.5C19.8 16.5 20.6 17.1 21 17.8C21.4 17.1 22.2 16.5 23.2 16.5C24.7 16.5 26 17.6 26 19.2C26 22.2 21 25.5 21 25.5Z" fill="#E11D48" />
          <line x1="27.5" y1="27.5" x2="35" y2="35" stroke="#FEF08A" strokeWidth="3.5" strokeLinecap="round" />
        </>
      );

    case 'dateNight':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9F1239" />
          <circle cx="24" cy="24" r="20" fill="#F43F5E" />
          <path d="M16 14H22L21 22C21 23.8 19.8 25 19 25C18.2 25 17 23.8 17 22L16 14Z" fill="#FEF08A" stroke="#881337" strokeWidth="1.2" />
          <path d="M26 14H32L31 22C31 23.8 29.8 25 29 25C28.2 25 27 23.8 27 22L26 14Z" fill="#FDE68A" stroke="#881337" strokeWidth="1.2" />
          <line x1="19" y1="25" x2="19" y2="34" stroke="#FFF1F2" strokeWidth="2" />
          <line x1="29" y1="25" x2="29" y2="34" stroke="#FFF1F2" strokeWidth="2" />
          <line x1="15.5" y1="34" x2="22.5" y2="34" stroke="#FFF1F2" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25.5" y1="34" x2="32.5" y2="34" stroke="#FFF1F2" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case 'weekendGetaway':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" />
          <circle cx="31" cy="15" r="4.5" fill="#FDE047" />
          <path d="M10 30C15 24 21 24 26 28C30 31 34 27 38 29V36H10V30Z" fill="#0284C7" />
          <path d="M14 25L24 14L33 25H14Z" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1.3" />
          <rect x="21" y="20" width="5" height="5" fill="#FFFBEB" />
        </>
      );

    case 'couplesCounseling':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" />
          <rect x="11" y="14" width="14" height="11" rx="4" fill="#FFFFFF" />
          <rect x="23" y="21" width="14" height="11" rx="4" fill="#FEF3C7" />
          <path d="M24 20.5C24 20.5 20.5 18 20.5 16C20.5 14.8 21.5 14 22.6 14C23.3 14 23.8 14.4 24 14.9C24.2 14.4 24.7 14 25.4 14C26.5 14 27.5 14.8 27.5 16C27.5 18 24 20.5 24 20.5Z" fill="#F43F5E" />
        </>
      );

    case 'weddingTier':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#A16207" />
          <circle cx="24" cy="24" r="20" fill="#EAB308" />
          <circle cx="19.5" cy="25.5" r="7" fill="none" stroke="#FFFBEB" strokeWidth="2.8" />
          <circle cx="28.5" cy="25.5" r="7" fill="none" stroke="#FEF08A" strokeWidth="2.8" />
          <polygon points="24,10 27.5,15.5 24,19 20.5,15.5" fill="#E0F2FE" stroke="#FFFFFF" strokeWidth="1.2" />
        </>
      );

    case 'stayAtHome':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#C2410C" />
          <circle cx="24" cy="24" r="20" fill="#F97316" />
          <polygon points="24,11 36,21 12,21" fill="#FFF7ED" />
          <rect x="15" y="21" width="18" height="14" rx="2" fill="#FFEDD5" stroke="#9A3412" strokeWidth="1.2" />
          <path d="M24 31C24 31 19 28 19 25.2C19 23.8 20.1 22.8 21.4 22.8C22.3 22.8 23.1 23.3 24 24.1C24.9 23.3 25.7 22.8 26.6 22.8C27.9 22.8 29 23.8 29 25.2C29 28 24 31 24 31Z" fill="#E11D48" />
        </>
      );

    case 'bestFriend':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4F46E5" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" />
          <circle cx="18" cy="18" r="4" fill="#FEF08A" />
          <circle cx="30" cy="18" r="4" fill="#FDE68A" />
          <path d="M12 33C12 27.5 15 24 18 24C21 24 23 26.5 24 29C25 26.5 27 24 30 24C33 24 36 27.5 36 33Z" fill="#E0E7FF" />
          <polygon points="24,10 25.6,13.2 29,13.6 26.5,16 27.2,19.4 24,17.7 20.8,19.4 21.5,16 19,13.6 22.4,13.2" fill="#FACC15" />
        </>
      );

    case 'downsizeHome':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#0D9488" />
          <polygon points="20,16 29,23 11,23" fill="#CCFBF1" />
          <rect x="13" y="23" width="14" height="11" rx="1.5" fill="#F0FDFA" stroke="#115E59" strokeWidth="1.2" />
          <path d="M32 13V29M32 29L28.5 25.5M32 29L35.5 25.5" stroke="#FDE047" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'mentorHeir':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" />
          <circle cx="17" cy="17" r="4.2" fill="#FEF3C7" />
          <path d="M11 33C11 26.5 14 23.5 17 23.5C20 23.5 23 26.5 23 33Z" fill="#DBEAFE" />
          <circle cx="31" cy="21" r="3.2" fill="#FDE68A" />
          <path d="M26 33C26 28.5 28.2 26 31 26C33.8 26 36 28.5 36 33Z" fill="#93C5FD" />
          <path d="M22 16L29 14L27 19" fill="none" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'publishMemoir':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#6D28D9" />
          <circle cx="24" cy="24" r="20" fill="#8B5CF6" />
          <rect x="13" y="12" width="19" height="24" rx="2.5" fill="#FFFBEB" stroke="#4C1D95" strokeWidth="1.5" />
          <rect x="13" y="12" width="4.5" height="24" rx="1" fill="#F59E0B" />
          <line x1="20" y1="18" x2="29" y2="18" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1="23" x2="28" y2="23" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M27 29L35 21L37 23L29 31L26 32Z" fill="#FACC15" stroke="#78350F" strokeWidth="0.9" />
        </>
      );

    case 'familyTrust':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E3A8A" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" />
          <path d="M24 10L35 15V24C35 30.5 30 35 24 37.5C18 35 13 30.5 13 24V15L24 10Z" fill="#EFF6FF" stroke="#FACC15" strokeWidth="2" />
          <text x="24" y="27.5" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">$</text>
        </>
      );

    case 'murderPoison':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#14532D" />
          <circle cx="24" cy="24" r="20" fill="#166534" />
          <rect x="20" y="10" width="8" height="4" rx="1" fill="#D9F99D" />
          <path d="M21 14H27L33 27C34 29.5 32.5 34 29 34H19C15.5 34 14 29.5 15 27L21 14Z" fill="#22C55E" stroke="#ECFCCB" strokeWidth="1.5" />
          <circle cx="21" cy="25" r="2" fill="#FEF08A" />
          <circle cx="27" cy="28" r="2.5" fill="#BEF264" />
        </>
      );

    case 'murderAccident':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7C2D12" />
          <circle cx="24" cy="24" r="20" fill="#C2410C" />
          <polygon points="24,11 36,33 12,33" fill="#FEF08A" stroke="#7C2D12" strokeWidth="1.6" />
          <line x1="24" y1="18" x2="24" y2="25.5" stroke="#991B1B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="29.5" r="1.8" fill="#991B1B" />
        </>
      );

    case 'murderAmbush':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#450A0A" />
          <circle cx="24" cy="24" r="20" fill="#991B1B" />
          <path d="M14 33L29 13L33 17L18 35L13 35Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="15" y1="26" x2="21" y2="32" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="31" cy="14" r="2.2" fill="#FCA5A5" />
        </>
      );

    case 'hireHitman':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#18181B" />
          <circle cx="24" cy="24" r="20" fill="#27272A" />
          <circle cx="24" cy="24" r="11" fill="none" stroke="#EF4444" strokeWidth="2.2" />
          <circle cx="24" cy="24" r="4.5" fill="none" stroke="#F87171" strokeWidth="1.6" />
          <line x1="24" y1="9" x2="24" y2="39" stroke="#EF4444" strokeWidth="1.8" />
          <line x1="9" y1="24" x2="39" y2="24" stroke="#EF4444" strokeWidth="1.8" />
          <circle cx="24" cy="24" r="2" fill="#FEF08A" />
        </>
      );

    case 'royalCrown':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#581C87" />
          <circle cx="24" cy="24" r="20" fill="#7E22CE" />
          <path d="M12 30L14 17L20 22L24 13L28 22L34 17L36 30Z" fill="#FACC15" stroke="#FEF9C3" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="12" y="30" width="24" height="4.5" rx="1.5" fill="#B45309" />
          <circle cx="24" cy="25" r="2.2" fill="#E11D48" />
          <circle cx="17.5" cy="26" r="1.6" fill="#38BDF8" />
          <circle cx="30.5" cy="26" r="1.6" fill="#38BDF8" />
        </>
      );

    case 'stateBanquet':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#881337" />
          <circle cx="24" cy="24" r="20" fill="#BE123C" />
          <ellipse cx="24" cy="29" rx="13" ry="5" fill="#FEF08A" stroke="#78350F" strokeWidth="1.3" />
          <path d="M13 28C13 20 18 16 24 16C30 16 35 20 35 28Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="24" cy="14" r="2.5" fill="#FACC15" />
        </>
      );

    case 'royalTour':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E3A8A" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" />
          <circle cx="24" cy="24" r="12" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.6" />
          <ellipse cx="24" cy="24" rx="5.5" ry="12" fill="none" stroke="#E0F2FE" strokeWidth="1.3" />
          <line x1="12" y1="24" x2="36" y2="24" stroke="#E0F2FE" strokeWidth="1.3" />
          <polygon points="24,9 26.5,13.5 21.5,13.5" fill="#FACC15" />
        </>
      );

    case 'royalParliament':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#78350F" />
          <circle cx="24" cy="24" r="20" fill="#B45309" />
          <rect x="19" y="11" width="10" height="24" rx="1.5" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.3" />
          <polygon points="24,7 30,12 18,12" fill="#FACC15" />
          <circle cx="24" cy="20" r="4" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.3" />
          <line x1="24" y1="20" x2="24" y2="17.5" stroke="#1E293B" strokeWidth="1.3" />
          <line x1="24" y1="20" x2="26" y2="20" stroke="#1E293B" strokeWidth="1.3" />
        </>
      );

    case 'royalScandal':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9F1239" />
          <circle cx="24" cy="24" r="20" fill="#E11D48" />
          <rect x="12" y="17" width="24" height="16" rx="3" fill="#1E293B" stroke="#FDE047" strokeWidth="1.5" />
          <circle cx="24" cy="25" r="5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="32,10 34,15 39,14 35,17 37,21 32,18 28,21 30,17 26,14 31,15" fill="#FDE047" />
        </>
      );

    case 'abdicate':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#334155" />
          <circle cx="24" cy="24" r="20" fill="#475569" />
          <path d="M13 28L15 18L20 22L24 15L28 22L33 18L35 28Z" fill="#CBD5E1" />
          <line x1="12" y1="13" x2="36" y2="35" stroke="#F43F5E" strokeWidth="3.2" strokeLinecap="round" />
        </>
      );

    case 'popularityStar':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          <polygon points="24,10 27.6,18.2 36.5,19 29.8,24.8 31.8,33.6 24,28.9 16.2,33.6 18.2,24.8 11.5,19 20.4,18.2" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="1.3" strokeLinejoin="round" />
        </>
      );

    case 'modelScout':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9D174D" />
          <circle cx="24" cy="24" r="20" fill="#EC4899" />
          <polygon points="10,36 19,17 29,17 38,36" fill="#FCE7F3" opacity="0.28" />
          <rect x="13" y="19" width="22" height="15" rx="3.5" fill="#1E1B4B" stroke="#FDE047" strokeWidth="1.5" />
          <rect x="19" y="15.5" width="10" height="4" rx="1.5" fill="#FDE047" />
          <circle cx="24" cy="26.5" r="5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="24" cy="26.5" r="2.2" fill="#0F172A" />
          <path d="M35 11L36.3 14.2L39.5 15.5L36.3 16.8L35 20L33.7 16.8L30.5 15.5L33.7 14.2Z" fill="#FEF08A" />
          <circle cx="14" cy="14" r="1.8" fill="#FEF9C3" />
        </>
      );

    case 'proAthlete':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#047857" />
          <circle cx="24" cy="24" r="20" fill="#10B981" />
          <circle cx="24" cy="24" r="11" fill="#F8FAFC" stroke="#065F46" strokeWidth="1.8" />
          <polygon points="24,16 29,20 27,26 21,26 19,20" fill="#0F172A" />
          <path d="M24 13V16M29 20L34 19M27 26L30 32M21 26L18 32M19 20L14 19" stroke="#0F172A" strokeWidth="1.5" />
        </>
      );

    case 'championshipCup':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#A16207" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" />
          <path d="M16 13H32V20C32 24.5 28.5 28 24 28C19.5 28 16 24.5 16 20V13Z" fill="#FEF08A" stroke="#78350F" strokeWidth="1.4" />
          <path d="M16 15H12C12 19.5 14 22 16.5 22M32 15H36C36 19.5 34 22 31.5 22" fill="none" stroke="#FEF9C3" strokeWidth="2.2" />
          <rect x="22" y="28" width="4" height="5" fill="#B45309" />
          <rect x="17" y="33" width="14" height="3.5" rx="1.2" fill="#78350F" />
        </>
      );

    case 'recordAlbum':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#581C87" />
          <circle cx="24" cy="24" r="20" fill="#9333EA" />
          <circle cx="24" cy="24" r="12" fill="#0F172A" stroke="#E9D5FF" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="5" fill="#F43F5E" />
          <circle cx="24" cy="24" r="1.8" fill="#FFFFFF" />
        </>
      );

    case 'worldTour':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9D174D" />
          <circle cx="24" cy="24" r="20" fill="#EC4899" />
          <rect x="20" y="11" width="8" height="14" rx="4" fill="#F8FAFC" stroke="#831843" strokeWidth="1.4" />
          <path d="M15 22C15 27 19 30 24 30C29 30 33 27 33 22" fill="none" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="24" y1="30" x2="24" y2="36" stroke="#FEF08A" strokeWidth="2.4" />
          <line x1="19" y1="36" x2="29" y2="36" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );

    case 'blockbusterFilm':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E293B" />
          <circle cx="24" cy="24" r="20" fill="#334155" />
          <rect x="12" y="18" width="24" height="16" rx="2.5" fill="#0F172A" stroke="#FACC15" strokeWidth="1.5" />
          <path d="M12 18L36 14V18H12Z" fill="#FACC15" />
          <polygon points="21,22 29,26 21,30" fill="#F43F5E" />
        </>
      );

    case 'megaStream':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B91C1C" />
          <circle cx="24" cy="24" r="20" fill="#EF4444" />
          <rect x="11" y="15" width="26" height="18" rx="4" fill="#FFFFFF" />
          <polygon points="21,19.5 30,24 21,28.5" fill="#DC2626" />
          <circle cx="33" cy="14" r="3.2" fill="#FACC15" />
        </>
      );

    case 'ceoKeynote':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E40AF" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" />
          <rect x="12" y="13" width="24" height="14" rx="2" fill="#0F172A" stroke="#93C5FD" strokeWidth="1.5" />
          <polyline points="15,23 20,19 25,21 32,16" fill="none" stroke="#4ADE80" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="20" y="29" width="8" height="7" rx="1" fill="#FDE047" />
        </>
      );

    case 'ceoInterview':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0E7490" />
          <circle cx="24" cy="24" r="20" fill="#06B6D4" />
          <rect x="11" y="14" width="26" height="17" rx="3" fill="#0F172A" stroke="#E0F2FE" strokeWidth="1.4" />
          <rect x="14" y="26" width="20" height="3" rx="1" fill="#EF4444" />
          <circle cx="24" cy="20" r="3.5" fill="#FEF08A" />
          <rect x="19" y="33" width="10" height="2.5" rx="1" fill="#E0F2FE" />
        </>
      );

    case 'ceoManifesto':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#065F46" />
          <circle cx="24" cy="24" r="20" fill="#059669" />
          <rect x="14" y="11" width="20" height="26" rx="2.5" fill="#FEF9C3" stroke="#064E3B" strokeWidth="1.5" />
          <polygon points="24,15 26,19.5 30.8,20 27.2,23 28.2,27.8 24,25.2 19.8,27.8 20.8,23 17.2,20 22,19.5" fill="#D97706" />
          <line x1="18" y1="32" x2="30" y2="32" stroke="#065F46" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'billionaireSummit':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#312E81" />
          <circle cx="24" cy="24" r="20" fill="#4338CA" />
          <polygon points="24,10 35,20 24,36 13,20" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.6" />
          <polyline points="13,20 24,23 35,20" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="24" y1="10" x2="24" y2="36" stroke="#BAE6FD" strokeWidth="1.3" />
        </>
      );

    case 'mutantAwakening':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#3B0764" />
          <circle cx="24" cy="24" r="20" fill="#581C87" />
          <circle cx="24" cy="24" r="11" fill="none" stroke="#C084FC" strokeWidth="2.2" strokeDasharray="4 2" />
          <path d="M16 14C20 19 28 19 32 14M16 34C20 29 28 29 32 34" stroke="#E9D5FF" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <polygon points="24,11 27,21 37,24 27,27 24,37 21,27 11,24 21,21" fill="#FDE047" />
          <circle cx="24" cy="24" r="3.4" fill="#FFFFFF" />
        </>
      );

    case 'soulHarvestGame':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7F1D1D" />
          <circle cx="24" cy="24" r="20" fill="#991B1B" />
          <circle cx="24" cy="24" r="14" fill="none" stroke="#FCA5A5" strokeWidth="1.8" strokeDasharray="5 3" />
          <circle cx="24" cy="24" r="9" fill="none" stroke="#F43F5E" strokeWidth="2.4" />
          <circle cx="24" cy="24" r="4.5" fill="#FEF08A" />
          <path d="M24 8V14M24 34V40M8 24H14M34 24H40" stroke="#FECDD3" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'sanityStabilize':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#0D9488" />
          <rect x="10" y="14" width="28" height="20" rx="4" fill="#042F2E" stroke="#5EEAD4" strokeWidth="1.4" />
          <path d="M12 24C15 17 18 17 21 24C24 31 27 31 30 24C32 19 34 19 36 24" fill="none" stroke="#2DD4BF" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M12 24C15 29 18 29 21 24C24 19 27 19 30 24C32 28 34 28 36 24" fill="none" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
        </>
      );

    case 'mindInfiltration':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#312E81" />
          <circle cx="24" cy="24" r="20" fill="#4F46E5" />
          <line x1="14" y1="16" x2="24" y2="24" stroke="#A5B4FC" strokeWidth="2" />
          <line x1="34" y1="16" x2="24" y2="24" stroke="#A5B4FC" strokeWidth="2" />
          <line x1="14" y1="32" x2="24" y2="24" stroke="#A5B4FC" strokeWidth="2" />
          <line x1="34" y1="32" x2="24" y2="24" stroke="#FDE047" strokeWidth="2.4" />
          <circle cx="14" cy="16" r="3.4" fill="#E0E7FF" />
          <circle cx="34" cy="16" r="3.4" fill="#38BDF8" />
          <circle cx="14" cy="32" r="3.4" fill="#C084FC" />
          <circle cx="34" cy="32" r="3.8" fill="#FDE047" />
          <circle cx="24" cy="24" r="4.8" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="1.5" />
        </>
      );

    case 'destroyHumanityBoss':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#450A0A" />
          <circle cx="24" cy="24" r="20" fill="#991B1B" />
          <circle cx="24" cy="24" r="12" fill="#0F172A" stroke="#F97316" strokeWidth="2" />
          <path d="M16 18L24 24L32 16M18 31L24 24L31 30" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="24" r="4.2" fill="#FEF08A" />
          <path d="M12 12L17 15M36 12L31 15M12 36L17 33M36 36L31 33" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'apotheosis':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#18181B" />
          <circle cx="24" cy="24" r="20" fill="#09090F" stroke="#FBBF24" strokeWidth="1.6" />
          <circle cx="24" cy="24" r="11" fill="none" stroke="#FDE047" strokeWidth="2.2" />
          <polygon points="24,8 27,20 39,24 27,28 24,40 21,28 9,24 21,20" fill="#FBBF24" />
          <circle cx="24" cy="24" r="4.5" fill="#FFFFFF" />
        </>
      );

    case 'divineCreation':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E1B4B" />
          <circle cx="24" cy="24" r="20" fill="#0F172A" stroke="#FBBF24" strokeWidth="1.4" />
          <circle cx="24" cy="24" r="8.5" fill="#38BDF8" stroke="#E0E7FF" strokeWidth="1.4" />
          <ellipse cx="24" cy="24" rx="16" ry="5.5" fill="none" stroke="#FBBF24" strokeWidth="2.2" transform="rotate(-24 24 24)" />
          <circle cx="34" cy="14" r="2.6" fill="#FEF08A" />
          <circle cx="13" cy="33" r="2" fill="#C4B5FD" />
        </>
      );

    case 'pantheon':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#27272A" />
          <circle cx="24" cy="24" r="20" fill="#18181B" stroke="#FBBF24" strokeWidth="1.4" />
          <polygon points="24,9 11,17 37,17" fill="#FBBF24" />
          <rect x="13" y="18" width="3.4" height="14" rx="1" fill="#E0E7FF" />
          <rect x="22.3" y="18" width="3.4" height="14" rx="1" fill="#E0E7FF" />
          <rect x="31.6" y="18" width="3.4" height="14" rx="1" fill="#E0E7FF" />
          <rect x="10" y="33" width="28" height="3.5" rx="1.2" fill="#FDE047" />
        </>
      );

    case 'seedHumanity':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#065F46" />
          <circle cx="24" cy="24" r="20" fill="#059669" />
          <circle cx="24" cy="25" r="10" fill="#0EA5E9" stroke="#D1FAE5" strokeWidth="1.5" />
          <path d="M18 23C20 19 25 19 27 22C29 25 25 30 21 29C18 28 17 25 18 23Z" fill="#4ADE80" />
          <path d="M24 9L25.5 13L29.5 14.5L25.5 16L24 20L22.5 16L18.5 14.5L22.5 13L24 9Z" fill="#FEF08A" />
        </>
      );

    case 'worldLawHarmony':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0284C7" />
          <circle cx="24" cy="24" r="10" fill="#FEF08A" />
          <path d="M24 9V13M24 35V39M9 24H13M35 24H39M13.5 13.5L16.5 16.5M31.5 31.5L34.5 34.5M34.5 13.5L31.5 16.5M16.5 31.5L13.5 34.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case 'worldLawMutant':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#581C87" />
          <circle cx="24" cy="24" r="20" fill="#7E22CE" />
          <path d="M16 12C28 16 28 24 16 28C28 32 28 36 16 36" fill="none" stroke="#F0ABFC" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M32 12C20 16 20 24 32 28C20 32 20 36 32 36" fill="none" stroke="#38BDF8" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="24" cy="24" r="3" fill="#FEF08A" />
        </>
      );

    case 'worldLawDread':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#450A0A" />
          <circle cx="24" cy="24" r="20" fill="#7F1D1D" />
          <path d="M10 24C14 16 20 14 24 14C28 14 34 16 38 24C34 32 28 34 24 34C20 34 14 32 10 24Z" fill="#0F172A" stroke="#F87171" strokeWidth="1.8" />
          <circle cx="24" cy="24" r="5.5" fill="#EF4444" />
          <ellipse cx="24" cy="24" rx="1.6" ry="4.5" fill="#FEF08A" />
        </>
      );

    case 'divineMiracle':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#D97706" />
          <path d="M24 9L27.5 19.5L38 23L27.5 26.5L24 37L20.5 26.5L10 23L20.5 19.5L24 9Z" fill="#FEF9C3" />
          <circle cx="24" cy="23" r="4" fill="#FFFFFF" />
          <circle cx="34" cy="13" r="2.2" fill="#FDE047" />
          <circle cx="14" cy="34" r="2" fill="#FDE047" />
        </>
      );

    case 'divineCataclysm':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7C2D12" />
          <circle cx="24" cy="24" r="20" fill="#B91C1C" />
          <polygon points="27,9 15,24 23,24 19,38 33,21 25,21" fill="#FDE047" stroke="#FFFFFF" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="14" cy="14" r="2.5" fill="#FCA5A5" />
          <circle cx="35" cy="33" r="2.5" fill="#FDBA74" />
        </>
      );

    case 'divineProphet':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#3730A3" />
          <circle cx="24" cy="24" r="20" fill="#4F46E5" />
          <rect x="13" y="13" width="22" height="22" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
          <line x1="17" y1="19" x2="31" y2="19" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
          <line x1="17" y1="24" x2="29" y2="24" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
          <line x1="17" y1="29" x2="25" y2="29" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="12" r="3.5" fill="#FDE047" />
        </>
      );

    case 'megastructureRings':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.4" />
          <circle cx="24" cy="24" r="6.5" fill="#38BDF8" />
          <ellipse cx="24" cy="24" rx="16" ry="5" fill="none" stroke="#FBBF24" strokeWidth="2.4" transform="rotate(-20 24 24)" />
          <ellipse cx="24" cy="24" rx="14" ry="4.5" fill="none" stroke="#E0E7FF" strokeWidth="1.6" transform="rotate(28 24 24)" />
        </>
      );

    case 'megastructureDyson':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#451A03" />
          <circle cx="24" cy="24" r="20" fill="#78350F" />
          <circle cx="24" cy="24" r="8" fill="#FDE047" />
          <circle cx="24" cy="24" r="14" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="6 3" />
          <polygon points="24,8 28,14 20,14" fill="#E0E7FF" />
          <polygon points="24,40 28,34 20,34" fill="#E0E7FF" />
          <polygon points="8,24 14,20 14,28" fill="#E0E7FF" />
          <polygon points="40,24 34,20 34,28" fill="#E0E7FF" />
        </>
      );

    case 'megastructureCitadel':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E1B4B" />
          <circle cx="24" cy="24" r="20" fill="#312E81" />
          <polygon points="24,9 32,25 24,39 16,25" fill="#C4B5FD" stroke="#FEF08A" strokeWidth="1.6" />
          <polygon points="24,13 28,24 24,33 20,24" fill="#FFFFFF" />
          <line x1="11" y1="24" x2="16" y2="24" stroke="#FBBF24" strokeWidth="2" />
          <line x1="32" y1="24" x2="37" y2="24" stroke="#FBBF24" strokeWidth="2" />
        </>
      );

    case 'anointDemigod':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#854D0E" />
          <circle cx="24" cy="24" r="20" fill="#CA8A04" />
          <ellipse cx="24" cy="13" rx="8" ry="2.6" fill="none" stroke="#FEF08A" strokeWidth="2.2" />
          <circle cx="24" cy="21" r="4.5" fill="#FFFFFF" />
          <path d="M14 35C15 29 19 26.5 24 26.5C29 26.5 33 29 34 35H14Z" fill="#FEF9C3" />
        </>
      );

    case 'resurrectLovedOne':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9D174D" />
          <circle cx="24" cy="24" r="20" fill="#DB2777" />
          <circle cx="24" cy="24" r="13" fill="none" stroke="#FDE047" strokeWidth="1.8" strokeDasharray="3 2" />
          <path d="M24 33C24 33 14 26.8 14 20.6C14 17.5 16.5 15.2 19.3 15.2C21.3 15.2 23 16.3 24 18C25 16.3 26.7 15.2 28.7 15.2C31.5 15.2 34 17.5 34 20.6C34 26.8 24 33 24 33Z" fill="#FFFFFF" />
          <polygon points="24,9 25.5,12.5 29,14 25.5,15.5 24,19 22.5,15.5 19,14 22.5,12.5" fill="#FEF08A" />
        </>
      );

    case 'cosmicLeviathan':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#09090F" />
          <circle cx="24" cy="24" r="20" fill="#1E1B4B" stroke="#C084FC" strokeWidth="1.6" />
          <path d="M11 26C14 15 22 12 31 15C35 16.5 37 21 34 26C31 31 24 34 17 31" fill="none" stroke="#A855F7" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="26" cy="21" r="3" fill="#F43F5E" />
          <circle cx="26" cy="21" r="1.2" fill="#FEF08A" />
          <path d="M14 28L10 34M20 31L18 37M28 31L32 36" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'eternalSlumber':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#1E293B" stroke="#FBBF24" strokeWidth="1.5" />
          <path d="M28 13C21.5 13 16.5 18 16.5 24.5C16.5 31 21.5 36 28 36C31 36 33.5 34.8 35.3 33C33.8 33.5 32.2 33.8 30.5 33.8C24.8 33.8 20.2 29.2 20.2 23.5C20.2 19.3 22.8 15.7 26.5 14.2C27 13.8 27.5 13.4 28 13Z" fill="#FDE047" />
          <circle cx="32" cy="16" r="1.8" fill="#E0E7FF" />
          <circle cx="35" cy="22" r="1.4" fill="#FBBF24" />
        </>
      );

    case 'ghostHaunting':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E1B4B" />
          <circle cx="24" cy="24" r="20" fill="#312E81" stroke="#67E8F9" strokeWidth="1.5" />
          <circle cx="24" cy="23" r="13" fill="#0F172A" opacity="0.45" />
          <path d="M15 35V22C15 16.8 19 12.8 24 12.8C29 12.8 33 16.8 33 22V35L29.8 32.5L27 35.2L24 32.5L21 35.2L18.2 32.5L15 35Z" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse cx="20.6" cy="22" rx="2" ry="2.6" fill="#1E1B4B" />
          <ellipse cx="27.4" cy="22" rx="2" ry="2.6" fill="#1E1B4B" />
          <circle cx="20.6" cy="21.4" r="0.7" fill="#67E8F9" />
          <circle cx="27.4" cy="21.4" r="0.7" fill="#67E8F9" />
          <ellipse cx="24" cy="27.5" rx="2.2" ry="1.4" fill="#312E81" />
          <circle cx="13" cy="16" r="1.4" fill="#A5F3FC" />
          <circle cx="35" cy="15" r="1.2" fill="#C4B5FD" />
        </>
      );

    case 'robberMugging':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7F1D1D" />
          <circle cx="24" cy="24" r="20" fill="#991B1B" stroke="#FCA5A5" strokeWidth="1.4" />
          <path d="M15 22C15 16 19 12 24 12C29 12 33 16 33 22V31C33 34 30 36 24 36C18 36 15 34 15 31V22Z" fill="#18181B" />
          <rect x="17" y="19.5" width="14" height="5.2" rx="2.6" fill="#FDE68A" />
          <circle cx="21" cy="22.1" r="1.4" fill="#18181B" />
          <circle cx="27" cy="22.1" r="1.4" fill="#18181B" />
          <path d="M29 29L37 23L38.5 24.8L31 31.5Z" fill="#E2E8F0" stroke="#475569" strokeWidth="0.9" />
          <rect x="26.5" y="29.5" width="4.5" height="2.4" rx="1" transform="rotate(-36 26.5 29.5)" fill="#F59E0B" />
        </>
      );

    case 'homeInvasion':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#450A0A" />
          <circle cx="24" cy="24" r="20" fill="#7F1D1D" stroke="#F59E0B" strokeWidth="1.5" />
          <path d="M12 23L24 12.5L36 23H33V35H15V23H12Z" fill="#1E293B" stroke="#F8FAFC" strokeWidth="1.4" />
          <rect x="21" y="25" width="6" height="10" rx="0.8" fill="#F59E0B" />
          <path d="M24 16L27 21H21L24 16Z" fill="#EF4444" />
          <circle cx="24" cy="19.8" r="1" fill="#FEF08A" />
          <path d="M31 15L35 19M35 15L31 19" stroke="#FCA5A5" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'serialStalker':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#09090B" />
          <circle cx="24" cy="24" r="20" fill="#18181B" stroke="#E11D48" strokeWidth="1.6" />
          <path d="M11 24C14.5 18.2 19 15.5 24 15.5C29 15.5 33.5 18.2 37 24C33.5 29.8 29 32.5 24 32.5C19 32.5 14.5 29.8 11 24Z" fill="#F8FAFC" />
          <circle cx="24" cy="24" r="5.5" fill="#BE123C" />
          <circle cx="24" cy="24" r="2.6" fill="#09090B" />
          <circle cx="25.6" cy="22.4" r="1.1" fill="#FFFFFF" />
          <path d="M14 14L19 18M34 14L29 18" stroke="#FB7185" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'moralDilemma':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#312E81" />
          <circle cx="24" cy="24" r="20" fill="#4338CA" stroke="#FDE047" strokeWidth="1.5" />
          <line x1="24" y1="12" x2="24" y2="34" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="18" y="34" width="12" height="3" rx="1.5" fill="#FBBF24" />
          <line x1="13" y1="17" x2="35" y2="15" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M13 17L10 25H16L13 17Z" fill="none" stroke="#E0E7FF" strokeWidth="1.3" />
          <path d="M9.5 25C10.5 27.5 15.5 27.5 16.5 25Z" fill="#34D399" />
          <path d="M35 15L32 23H38L35 15Z" fill="none" stroke="#E0E7FF" strokeWidth="1.3" />
          <path d="M31.5 23C32.5 25.5 37.5 25.5 38.5 23Z" fill="#FB7185" />
        </>
      );

    case 'emergencyRescue':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" stroke="#FEF08A" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="12" fill="#FFFFFF" />
          <rect x="21.2" y="15.5" width="5.6" height="17" rx="1.4" fill="#DC2626" />
          <rect x="15.5" y="21.2" width="17" height="5.6" rx="1.4" fill="#DC2626" />
          <circle cx="24" cy="24" r="14.5" fill="none" stroke="#CCFBF1" strokeWidth="1.2" strokeDasharray="3 3" />
        </>
      );

    case 'schoolDrama':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#3B82F6" stroke="#FDE047" strokeWidth="1.5" />
          <rect x="13" y="15" width="22" height="16" rx="2.5" fill="#FEF9C3" stroke="#1E3A8A" strokeWidth="1.5" />
          <line x1="17" y1="20" x2="31" y2="20" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
          <line x1="17" y1="25" x2="26" y2="25" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
          <circle cx="33" cy="31" r="5.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M33 28.4V31.6M33 33.4V33.9" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'landlordRent':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.5" />
          <path d="M12 22L24 12.5L36 22H33V33.5H15V22H12Z" fill="#FFFBEB" stroke="#92400E" strokeWidth="1.4" />
          <circle cx="24" cy="23.5" r="3.2" fill="#D97706" />
          <path d="M24 26.7V32M24 29.2H27" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'officePolitics':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#334155" />
          <circle cx="24" cy="24" r="20" fill="#475569" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="13" y="17" width="22" height="16" rx="2.8" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.5" />
          <path d="M19 17V14.5C19 13.5 19.8 12.8 20.8 12.8H27.2C28.2 12.8 29 13.5 29 14.5V17" fill="none" stroke="#FDE047" strokeWidth="2" />
          <path d="M13 24H35" stroke="#CBD5E1" strokeWidth="1.6" />
          <rect x="21.5" y="21.8" width="5" height="4.4" rx="1" fill="#F59E0B" />
        </>
      );

    case 'commuteTraffic':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0284C7" stroke="#BAE6FD" strokeWidth="1.5" />
          <rect x="19" y="11" width="10" height="24" rx="3" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.2" />
          <circle cx="24" cy="16.5" r="2.7" fill="#EF4444" />
          <circle cx="24" cy="23" r="2.7" fill="#FBBF24" />
          <circle cx="24" cy="29.5" r="2.7" fill="#22C55E" />
          <path d="M11 33L16 28M37 33L32 28" stroke="#E0F2FE" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'scamAlert':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" stroke="#FDE047" strokeWidth="1.5" />
          <rect x="16" y="11.5" width="16" height="25" rx="3" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.4" />
          <rect x="18.2" y="14.5" width="11.6" height="17" rx="1.2" fill="#FEF2F2" />
          <polygon points="24,16.5 28.5,25 19.5,25" fill="#F59E0B" stroke="#B91C1C" strokeWidth="1" />
          <line x1="24" y1="19.5" x2="24" y2="22.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="24" cy="24" r="0.8" fill="#FFFFFF" />
          <circle cx="24" cy="34" r="1.2" fill="#94A3B8" />
        </>
      );

    case 'familyParenting':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#0D9488" stroke="#A7F3D0" strokeWidth="1.5" />
          <circle cx="18" cy="18.5" r="3.8" fill="#FEF3C7" />
          <circle cx="30" cy="18.5" r="3.8" fill="#FDE68A" />
          <circle cx="24" cy="23.5" r="2.8" fill="#FFFFFF" />
          <path d="M12.5 33C13 27.5 15.5 25 18.5 25C20 25 21 25.5 21.8 26.5" fill="#CCFBF1" />
          <path d="M35.5 33C35 27.5 32.5 25 29.5 25C28 25 27 25.5 26.2 26.5" fill="#CCFBF1" />
          <path d="M19.5 34.5C20 30 21.8 28.2 24 28.2C26.2 28.2 28 30 28.5 34.5H19.5Z" fill="#FEF08A" />
        </>
      );

    case 'seniorLife':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#4338CA" />
          <circle cx="24" cy="24" r="20" fill="#6366F1" stroke="#E0E7FF" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="12" fill="#FEF9C3" stroke="#312E81" strokeWidth="1.5" />
          <line x1="24" y1="24" x2="24" y2="17" stroke="#312E81" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="24" y1="24" x2="29.5" y2="26.5" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="24" r="1.8" fill="#D97706" />
          <path d="M16 11L24 7L32 11" fill="none" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'movingOut':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#047857" />
          <circle cx="24" cy="24" r="20" fill="#10B981" stroke="#D1FAE5" strokeWidth="1.5" />
          <rect x="13" y="20" width="16" height="14" rx="1.8" fill="#FDE68A" stroke="#78350F" strokeWidth="1.4" />
          <path d="M13 24H29M21 20V34" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="32.5" cy="16.5" r="4.2" fill="#FEF08A" stroke="#065F46" strokeWidth="1.4" />
          <path d="M32.5 20.7V27.5M32.5 24.5H35.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'classroomReportCard':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" stroke="#BFDBFE" strokeWidth="1.5" />
          <rect x="13.5" y="11" width="21" height="26" rx="2.5" fill="#FFFBEB" stroke="#1E3A8A" strokeWidth="1.4" />
          <rect x="18" y="9" width="12" height="4" rx="1.5" fill="#F59E0B" stroke="#92400E" strokeWidth="1.1" />
          <text x="16.5" y="23.5" fontSize="9.5" fontWeight="900" fill="#DC2626" fontFamily="sans-serif">A+</text>
          <line x1="17" y1="27.5" x2="31" y2="27.5" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="17" y1="31.5" x2="27" y2="31.5" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M29.5 19.5L32.5 16.5L35 19L32 22Z" fill="#10B981" />
        </>
      );

    case 'academicOlympiad':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#B45309" />
          <circle cx="24" cy="24" r="20" fill="#D97706" stroke="#FEF08A" strokeWidth="1.5" />
          <path d="M16 11H32L29.5 20.5H18.5Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.2" />
          <line x1="21" y1="11" x2="22" y2="20.5" stroke="#FEF08A" strokeWidth="1.5" />
          <line x1="27" y1="11" x2="26" y2="20.5" stroke="#FEF08A" strokeWidth="1.5" />
          <circle cx="24" cy="28" r="9" fill="#FDE047" stroke="#92400E" strokeWidth="1.6" />
          <circle cx="24" cy="28" r="6.2" fill="#F59E0B" />
          <polygon points="24,23.2 25.4,26.3 28.8,26.6 26.2,28.8 27,32.1 24,30.3 21,32.1 21.8,28.8 19.2,26.6 22.6,26.3" fill="#FFFBEB" />
        </>
      );

    case 'schoolRomance':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#BE185D" />
          <circle cx="24" cy="24" r="20" fill="#EC4899" stroke="#FBCFE8" strokeWidth="1.5" />
          <rect x="12" y="16.5" width="24" height="16.5" rx="2.5" fill="#FFF1F2" stroke="#9D174D" strokeWidth="1.4" />
          <path d="M12.5 17.5L24 26L35.5 17.5" fill="none" stroke="#F472B6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 29.2C24 29.2 18.2 25.6 18.2 21.8C18.2 19.9 19.7 18.5 21.5 18.5C22.6 18.5 23.5 19.1 24 19.9C24.5 19.1 25.4 18.5 26.5 18.5C28.3 18.5 29.8 19.9 29.8 21.8C29.8 25.6 24 29.2 24 29.2Z" fill="#E11D48" />
          <circle cx="15" cy="13" r="1.5" fill="#FEF08A" />
          <circle cx="33" cy="12.5" r="1.2" fill="#FEF08A" />
        </>
      );

    case 'dormRoommates':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" stroke="#CCFBF1" strokeWidth="1.5" />
          <line x1="12.5" y1="12" x2="12.5" y2="35.5" stroke="#134E4A" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="35.5" y1="12" x2="35.5" y2="35.5" stroke="#134E4A" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="13.5" y="16.5" width="21" height="4.5" rx="1.2" fill="#FEF3C7" stroke="#0F766E" strokeWidth="1.1" />
          <rect x="14.5" y="14.3" width="6" height="2.4" rx="1" fill="#F97316" />
          <rect x="13.5" y="27" width="21" height="4.5" rx="1.2" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="1.1" />
          <rect x="14.5" y="24.8" width="6" height="2.4" rx="1" fill="#3B82F6" />
          <line x1="29" y1="16.5" x2="29" y2="35" stroke="#FEF08A" strokeWidth="1.7" />
          <line x1="33" y1="16.5" x2="33" y2="35" stroke="#FEF08A" strokeWidth="1.7" />
          <line x1="29" y1="21" x2="33" y2="21" stroke="#FEF08A" strokeWidth="1.4" />
          <line x1="29" y1="25" x2="33" y2="25" stroke="#FEF08A" strokeWidth="1.4" />
          <line x1="29" y1="30" x2="33" y2="30" stroke="#FEF08A" strokeWidth="1.4" />
        </>
      );

    case 'familyDinner':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#C2410C" />
          <circle cx="24" cy="24" r="20" fill="#EA580C" stroke="#FED7AA" strokeWidth="1.5" />
          <ellipse cx="24" cy="30.5" rx="13.5" ry="4.5" fill="#9A3412" />
          <path d="M13 24.5H35C34.5 29.8 30 32.5 24 32.5C18 32.5 13.5 29.8 13 24.5Z" fill="#FFFBEB" stroke="#7C2D12" strokeWidth="1.4" />
          <ellipse cx="24" cy="24.5" rx="11" ry="3.2" fill="#FDE68A" stroke="#7C2D12" strokeWidth="1.2" />
          <path d="M19.5 18.5C19.5 16.5 21 15.5 20.5 13.5" fill="none" stroke="#FEF9C3" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M24 17.5C24 15.5 25.5 14.5 25 12.5" fill="none" stroke="#FEF9C3" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M28.5 18.5C28.5 16.5 30 15.5 29.5 13.5" fill="none" stroke="#FEF9C3" strokeWidth="1.7" strokeLinecap="round" />
          <line x1="27" y1="23.5" x2="36" y2="15" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="29" y1="24.3" x2="37.5" y2="17" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );

    case 'holidayReunion':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" stroke="#FDE047" strokeWidth="1.6" />
          <rect x="20.5" y="10" width="7" height="2.6" rx="1" fill="#FACC15" />
          <ellipse cx="24" cy="23" rx="10" ry="10.5" fill="#EF4444" stroke="#FDE047" strokeWidth="1.6" />
          <path d="M24 12.5C20 16 20 30 24 33.5M24 12.5C28 16 28 30 24 33.5" fill="none" stroke="#FDE047" strokeWidth="1.2" />
          <rect x="20.5" y="33" width="7" height="2.4" rx="1" fill="#FACC15" />
          <line x1="24" y1="35.4" x2="24" y2="39.5" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="13.5" cy="14" r="1.5" fill="#FEF08A" />
          <circle cx="34.5" cy="14" r="1.5" fill="#FEF08A" />
          <circle cx="13" cy="31" r="1.2" fill="#FDE047" />
          <circle cx="35" cy="31" r="1.2" fill="#FDE047" />
        </>
      );

    case 'parentingMilestone':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0284C7" stroke="#BAE6FD" strokeWidth="1.5" />
          <circle cx="18.5" cy="17" r="4.2" fill="#FEF3C7" stroke="#0C4A6E" strokeWidth="1.2" />
          <path d="M12.5 33.5C13 26.8 15.2 23.5 18.5 23.5C21.8 23.5 24 26.8 24.5 33.5Z" fill="#E0F2FE" />
          <circle cx="30" cy="22" r="3.2" fill="#FDE68A" stroke="#0C4A6E" strokeWidth="1.2" />
          <path d="M25.5 34C25.8 29.2 27.6 26.8 30 26.8C32.4 26.8 34.2 29.2 34.5 34Z" fill="#FEF08A" />
          <polygon points="31.5,11.5 32.7,14.2 35.6,14.5 33.4,16.4 34.1,19.2 31.5,17.7 28.9,19.2 29.6,16.4 27.4,14.5 30.3,14.2" fill="#FDE047" />
        </>
      );

    case 'familyCrisis':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7F1D1D" />
          <circle cx="24" cy="24" r="20" fill="#B91C1C" stroke="#FECACA" strokeWidth="1.5" />
          <path d="M12 22.5L24 12.5L36 22.5V34.5H12V22.5Z" fill="#FEF2F2" stroke="#7F1D1D" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M10.5 23L24 11.5L37.5 23" fill="none" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="22" y="20.5" width="4" height="10" rx="1" fill="#DC2626" />
          <rect x="19" y="23.5" width="10" height="4" rx="1" fill="#DC2626" />
          <path d="M31.5 11.5L29 16.5H32L30 21" fill="none" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'corpCredibility':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#064E3B" />
          <circle cx="24" cy="24" r="20" fill="#047857" stroke="#A7F3D0" strokeWidth="1.5" />
          <path d="M24 10.5L34.5 15V23.8C34.5 30.2 30 35.2 24 37.5C18 35.2 13.5 30.2 13.5 23.8V15L24 10.5Z" fill="#FEF3C7" stroke="#065F46" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M24 13.5L31.5 16.7V23.5C31.5 28.4 28.2 32.3 24 34.2C19.8 32.3 16.5 28.4 16.5 23.5V16.7L24 13.5Z" fill="#10B981" />
          <path d="M19.5 24.2L22.6 27.3L29.2 20.5" fill="none" stroke="#FEF08A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="10.5" r="2" fill="#FACC15" />
        </>
      );

    case 'productPortfolio':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#312E81" />
          <circle cx="24" cy="24" r="20" fill="#4338CA" stroke="#C7D2FE" strokeWidth="1.5" />
          <polygon points="24,11 35,16.5 24,22 13,16.5" fill="#FDE68A" stroke="#312E81" strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points="13,16.5 24,22 24,35 13,29.5" fill="#F59E0B" stroke="#312E81" strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points="35,16.5 24,22 24,35 35,29.5" fill="#D97706" stroke="#312E81" strokeWidth="1.2" strokeLinejoin="round" />
          <line x1="18.5" y1="13.8" x2="29.5" y2="19.2" stroke="#92400E" strokeWidth="1.6" />
          <circle cx="34.5" cy="13.5" r="2.2" fill="#38BDF8" />
        </>
      );

    case 'supplierNetwork':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#134E4A" />
          <circle cx="24" cy="24" r="20" fill="#0F766E" stroke="#99F6E4" strokeWidth="1.5" />
          <rect x="11.5" y="18.5" width="16.5" height="10.5" rx="1.6" fill="#F8FAFC" stroke="#134E4A" strokeWidth="1.3" />
          <path d="M28 21H33.5L36.5 24.8V29H28V21Z" fill="#FDE68A" stroke="#134E4A" strokeWidth="1.3" strokeLinejoin="round" />
          <rect x="13.8" y="20.8" width="5" height="5.5" rx="0.8" fill="#38BDF8" />
          <rect x="20.4" y="20.8" width="5" height="5.5" rx="0.8" fill="#F97316" />
          <circle cx="17" cy="31" r="3" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.4" />
          <circle cx="32" cy="31" r="3" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.4" />
          <path d="M14 14.5C18 11.8 29 11.8 34 15" fill="none" stroke="#5EEAD4" strokeWidth="1.7" strokeLinecap="round" strokeDasharray="2.5 2.5" />
        </>
      );

    case 'facilitiesPayroll':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E293B" />
          <circle cx="24" cy="24" r="20" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="25.5" y="12.5" width="10" height="22" rx="1.2" fill="#E0F2FE" stroke="#0F172A" strokeWidth="1.2" />
          <rect x="27.8" y="15.5" width="2.2" height="2.6" fill="#0284C7" />
          <rect x="31.2" y="15.5" width="2.2" height="2.6" fill="#0284C7" />
          <rect x="27.8" y="20" width="2.2" height="2.6" fill="#0284C7" />
          <rect x="31.2" y="20" width="2.2" height="2.6" fill="#0284C7" />
          <rect x="27.8" y="24.5" width="2.2" height="2.6" fill="#0284C7" />
          <rect x="31.2" y="24.5" width="2.2" height="2.6" fill="#0284C7" />
          <path d="M11.5 34.5V22.5L17.5 19V22.5L23.5 19V34.5H11.5Z" fill="#FDE68A" stroke="#0F172A" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="14" y="26.5" width="3" height="3.5" fill="#B45309" />
          <rect x="18.8" y="26.5" width="3" height="3.5" fill="#B45309" />
          <rect x="12.5" y="14" width="3" height="7.5" rx="0.8" fill="#94A3B8" />
        </>
      );

    case 'businessConsultant':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E3A8A" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" stroke="#BFDBFE" strokeWidth="1.5" />
          <rect x="12" y="14" width="24" height="17" rx="2.5" fill="#F8FAFC" stroke="#1E3A8A" strokeWidth="1.4" />
          <line x1="16" y1="27" x2="32" y2="27" stroke="#94A3B8" strokeWidth="1.3" />
          <rect x="16.5" y="22.5" width="3" height="4.5" rx="0.6" fill="#3B82F6" />
          <rect x="21.5" y="19.5" width="3" height="7.5" rx="0.6" fill="#10B981" />
          <rect x="26.5" y="16.8" width="3" height="10.2" rx="0.6" fill="#F59E0B" />
          <circle cx="31.5" cy="30.5" r="5" fill="#FEF08A" stroke="#1E3A8A" strokeWidth="1.5" />
          <line x1="35.2" y1="34.2" x2="38.2" y2="37.2" stroke="#FEF08A" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M29.6 30.5L31 31.9L33.8 29.1" fill="none" stroke="#1E3A8A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'corporateLoanDebt':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7C2D12" />
          <circle cx="24" cy="24" r="20" fill="#B45309" stroke="#FDE68A" strokeWidth="1.5" />
          <polygon points="24,11 36,17 12,17" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.3" strokeLinejoin="round" />
          <rect x="14.5" y="18.5" width="3" height="11.5" rx="0.6" fill="#FFFBEB" />
          <rect x="22.5" y="18.5" width="3" height="11.5" rx="0.6" fill="#FFFBEB" />
          <rect x="30.5" y="18.5" width="3" height="11.5" rx="0.6" fill="#FFFBEB" />
          <rect x="12" y="30.5" width="24" height="3.6" rx="1" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.2" />
          <circle cx="33.5" cy="14" r="4.8" fill="#DC2626" stroke="#FEF2F2" strokeWidth="1.2" />
          <line x1="31.2" y1="14" x2="35.8" y2="14" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'productRecall':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#9A3412" />
          <circle cx="24" cy="24" r="20" fill="#EA580C" stroke="#FED7AA" strokeWidth="1.5" />
          <polygon points="24,11.5 36.5,33.5 11.5,33.5" fill="#FEF08A" stroke="#7C2D12" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="24" y1="19" x2="24" y2="26.2" stroke="#B91C1C" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="24" cy="29.8" r="1.7" fill="#B91C1C" />
          <path d="M15 15.5C17.5 12.2 22 10.8 26.5 11.4" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <polygon points="14,17.2 13.5,12.8 17.5,14.8" fill="#FFFFFF" />
        </>
      );

    case 'bankruptcyAlert':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#450A0A" />
          <circle cx="24" cy="24" r="20" fill="#991B1B" stroke="#FCA5A5" strokeWidth="1.6" />
          <path d="M12.5 16L19.5 22L24.5 18L34.5 29" fill="none" stroke="#FDE047" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="36.2,30.8 34.5,24.5 29.8,29.2" fill="#FDE047" />
          <rect x="13" y="29" width="13.5" height="5.5" rx="1.4" fill="#FEE2E2" stroke="#7F1D1D" strokeWidth="1.3" />
          <path d="M17.5 29L19.5 32L18 34.5" fill="none" stroke="#991B1B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="33" cy="14" r="2.2" fill="#FCA5A5" />
        </>
      );

    case 'sportBadminton':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#064E3B" />
          <circle cx="24" cy="24" r="20" fill="#059669" stroke="#A7F3D0" strokeWidth="1.5" />
          {/* Crossed Badminton Racket */}
          <ellipse cx="18.5" cy="18.5" rx="6.2" ry="7.8" transform="rotate(-40 18.5 18.5)" fill="#047857" stroke="#FEF08A" strokeWidth="2" />
          <line x1="23.5" y1="24" x2="33.5" y2="35" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
          {/* Shuttlecock */}
          <polygon points="26,17 34.5,12 37.5,19 29.5,23" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.1" strokeLinejoin="round" />
          <line x1="29.5" y1="15.5" x2="32.5" y2="20.8" stroke="#94A3B8" strokeWidth="1.1" />
          <circle cx="27" cy="20.2" r="3" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.1" />
        </>
      );

    case 'sportVolleyball':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0369A1" />
          <circle cx="24" cy="24" r="20" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="11.5" fill="#FFFBEB" stroke="#0C4A6E" strokeWidth="1.6" />
          <path d="M13 21C18.5 18 29.5 18 35 21" fill="none" stroke="#2563EB" strokeWidth="2.2" />
          <path d="M24 12.5C21.5 18.5 21.5 29.5 24 35.5" fill="none" stroke="#F59E0B" strokeWidth="2.2" />
          <path d="M14.5 29.5C20 26 28 26 33.5 29.5" fill="none" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="24" cy="24" r="11.5" fill="none" stroke="#0C4A6E" strokeWidth="1.6" />
        </>
      );

    case 'sportFootball':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#14532D" />
          <circle cx="24" cy="24" r="20" fill="#16A34A" stroke="#DCFCE7" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="11.5" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.6" />
          <polygon points="24,18.5 28.5,21.8 26.8,27.2 21.2,27.2 19.5,21.8" fill="#0F172A" />
          <line x1="24" y1="18.5" x2="24" y2="12.5" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="28.5" y1="21.8" x2="34.5" y2="19.8" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="19.5" y1="21.8" x2="13.5" y2="19.8" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="26.8" y1="27.2" x2="30.5" y2="32.5" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="21.2" y1="27.2" x2="17.5" y2="32.5" stroke="#0F172A" strokeWidth="1.5" />
        </>
      );

    case 'sportBasketball':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7C2D12" />
          <circle cx="24" cy="24" r="20" fill="#EA580C" stroke="#FED7AA" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="11.5" fill="#F97316" stroke="#431407" strokeWidth="1.8" />
          <line x1="24" y1="12.5" x2="24" y2="35.5" stroke="#431407" strokeWidth="1.7" />
          <line x1="12.5" y1="24" x2="35.5" y2="24" stroke="#431407" strokeWidth="1.7" />
          <path d="M16 15.5C19.5 19.5 19.5 28.5 16 32.5" fill="none" stroke="#431407" strokeWidth="1.6" />
          <path d="M32 15.5C28.5 19.5 28.5 28.5 32 32.5" fill="none" stroke="#431407" strokeWidth="1.6" />
        </>
      );

    case 'scoutDraft':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E1B4B" />
          <circle cx="24" cy="24" r="20" fill="#312E81" stroke="#FDE047" strokeWidth="1.6" />
          <rect x="13" y="12" width="22" height="25" rx="3" fill="#F8FAFC" stroke="#1E1B4B" strokeWidth="1.4" />
          <rect x="18" y="9.5" width="12" height="4.2" rx="1.5" fill="#F59E0B" />
          <polygon points="24,16.5 25.8,20.5 30,21 26.8,24 27.6,28.2 24,26.1 20.4,28.2 21.2,24 18,21 22.2,20.5" fill="#F59E0B" />
          <line x1="17" y1="31.5" x2="31" y2="31.5" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case 'proRehab':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F766E" />
          <circle cx="24" cy="24" r="20" fill="#14B8A6" stroke="#CCFBF1" strokeWidth="1.5" />
          <rect x="12.5" y="15" width="23" height="19" rx="3" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
          <path d="M19 15V12.5C19 11.4 19.9 10.5 21 10.5H27C28.1 10.5 29 11.4 29 12.5V15" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="21.5" y="19" width="5" height="11" rx="1" fill="#EF4444" />
          <rect x="18.5" y="22" width="11" height="5" rx="1" fill="#EF4444" />
        </>
      );

    case 'hallOfFame':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#18181B" />
          <circle cx="24" cy="24" r="20" fill="#27272A" stroke="#FACC15" strokeWidth="1.8" />
          {/* Laurel Wreath & Gold Trophy Crest */}
          <path d="M14.5 28C12.5 24 13 18.5 16.5 14.5M33.5 28C35.5 24 35 18.5 31.5 14.5" fill="none" stroke="#FDE047" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M18 14H30V21.5C30 24.8 27.3 27.5 24 27.5C20.7 27.5 18 24.8 18 21.5V14Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.3" />
          <rect x="22" y="27.5" width="4" height="4.5" fill="#FDE047" />
          <rect x="17.5" y="32" width="13" height="3.5" rx="1.2" fill="#D97706" stroke="#FEF08A" strokeWidth="1" />
          <polygon points="24,16.5 25,19 27.6,19.2 25.6,20.9 26.2,23.5 24,22.1 21.8,23.5 22.4,20.9 20.4,19.2 23,19" fill="#FFFBEB" />
        </>
      );

    case 'socialMediaHub':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#701A75" />
          <circle cx="24" cy="24" r="20" fill="#C026D3" stroke="#F5D0FE" strokeWidth="1.5" />
          <rect x="12" y="15" width="24" height="17" rx="4.5" fill="#0F172A" stroke="#FDE047" strokeWidth="1.4" />
          <polygon points="21,19.2 29.5,23.5 21,27.8" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1.1" strokeLinejoin="round" />
          <circle cx="33.5" cy="14" r="3.2" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M14.5 12C17 9.8 21.5 9.2 25 10" fill="none" stroke="#F5D0FE" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );

    case 'verifiedCreator':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1D4ED8" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" stroke="#BFDBFE" strokeWidth="1.5" />
          <polygon points="24,9.5 27.8,13 33,12.5 34.5,17.5 38.5,21 36,25.8 37.5,31 32.5,33 30,37.8 24,36 18,37.8 15.5,33 10.5,31 12,25.8 9.5,21 13.5,17.5 15,12.5 20.2,13" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M18 24.2L22.2 28.4L30.5 19.6" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'brandSponsorship':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#065F46" />
          <circle cx="24" cy="24" r="20" fill="#10B981" stroke="#D1FAE5" strokeWidth="1.5" />
          <rect x="13" y="13" width="22" height="22" rx="3" fill="#FFFBEB" stroke="#064E3B" strokeWidth="1.4" />
          <line x1="17" y1="18.5" x2="31" y2="18.5" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="17" y1="23" x2="26" y2="23" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="29.5" cy="29.5" r="5" fill="#F59E0B" stroke="#78350F" strokeWidth="1.3" />
          <text x="29.5" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="900">$</text>
        </>
      );

    case 'maVovinam':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E3A8A" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.4" />
          {/* Blue Vovinam Vo Phuc + Golden Yellow Belt + Yin-Yang Crest */}
          <path d="M13 15L24 23.5L35 15V34H13Z" fill="#1D4ED8" stroke="#DBEAFE" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M16.5 15L24 22.5L31.5 15" fill="none" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
          <rect x="12.5" y="25" width="23" height="3.8" rx="1.2" fill="#FACC15" stroke="#78350F" strokeWidth="0.9" />
          <path d="M21 28.8L18 35.5M27 28.8L30 35.5" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="24" cy="14" r="3.6" fill="#FDE047" stroke="#DC2626" strokeWidth="1.2" />
          <path d="M24 10.6A3.4 3.4 0 0 1 24 17.4A1.7 1.7 0 0 1 24 14A1.7 1.7 0 0 0 24 10.6Z" fill="#DC2626" />
        </>
      );

    case 'maKarate':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7F1D1D" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" stroke="#FECACA" strokeWidth="1.4" />
          {/* White Karate Gi + Black Belt + Rising Sun */}
          <circle cx="24" cy="15" r="4.5" fill="#FEF08A" />
          <path d="M13.5 16.5L24 24.5L34.5 16.5V34.5H13.5Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M16 16.5L24 23.5L32 16.5" fill="none" stroke="#94A3B8" strokeWidth="1.8" />
          <rect x="12.5" y="25.5" width="23" height="3.8" rx="1.2" fill="#0F172A" />
          <path d="M21 29.3L18.5 36M27 29.3L29.5 36" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <rect x="29.5" y="26.2" width="3.5" height="2.4" fill="#FACC15" />
        </>
      );

    case 'maTaekwondo':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#1E40AF" stroke="#BFDBFE" strokeWidth="1.4" />
          {/* Taegeuk Spiral + Dynamic High Kick Silhouette */}
          <circle cx="17.5" cy="17.5" r="6" fill="#EF4444" />
          <path d="M11.5 17.5A6 6 0 0 0 23.5 17.5A3 3 0 0 0 17.5 17.5A3 3 0 0 1 11.5 17.5Z" fill="#3B82F6" />
          <path d="M17 34L23.5 25L35 16.5" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M23.5 25L29 34.5" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="22.5" cy="21" r="2.7" fill="#FDE047" />
          <path d="M31 12.5L36.5 14.5L34.5 20" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case 'maJudo':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E293B" />
          <circle cx="24" cy="24" r="20" fill="#0F766E" stroke="#99F6E4" strokeWidth="1.4" />
          {/* Woven White Judogi Lapels + Circular Throw Arc */}
          <path d="M13 24A11 11 0 0 1 33 17" fill="none" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="35.5,18.5 30,18.5 33.5,13.5" fill="#FDE047" />
          <path d="M15 16L24 25L33 16V33.5H15Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.2" />
          <path d="M15 18L24 26L33 18" fill="none" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="14" y="26.5" width="20" height="3.6" rx="1.1" fill="#0F172A" />
          <circle cx="24" cy="28.3" r="2.1" fill="#F59E0B" />
        </>
      );

    case 'maBoxing':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#EF4444" stroke="#FEE2E2" strokeWidth="1.4" />
          {/* Championship Crimson Boxing Glove + White Wrist Tape */}
          <path d="M14 23C14 15.5 19.5 12 26.5 12C32.5 12 36 16 36 21.5C36 26.5 32.5 29.5 28 30H18C15.5 30 14 27 14 23Z" fill="#B91C1C" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M14 23C11.5 22.5 10.5 20 11.8 18C13 16 15.8 16.5 17 18.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M19 16.5C22 14.5 27.5 14.5 31 17" fill="none" stroke="#FCA5A5" strokeWidth="2" strokeLinecap="round" />
          <rect x="16.5" y="29.5" width="14" height="6.5" rx="2" fill="#FFFFFF" stroke="#7F1D1D" strokeWidth="1.3" />
          <line x1="19" y1="32.7" x2="28" y2="32.7" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'maMuayThai':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#78350F" />
          <circle cx="24" cy="24" r="20" fill="#D97706" stroke="#FDE68A" strokeWidth="1.4" />
          {/* Mongkhon Headband Crown + Crossed Shin/Elbow Strikes */}
          <ellipse cx="24" cy="18" rx="10.5" ry="5.5" fill="none" stroke="#FEF08A" strokeWidth="3.2" />
          <path d="M24 12.5V8.5M24 12.5L21 9.5M24 12.5L27 9.5" stroke="#DC2626" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M14 33L24 23L34 33" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 25L24 31L32 25" fill="none" stroke="#7F1D1D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="23.5" r="3" fill="#DC2626" stroke="#FEF08A" strokeWidth="1.2" />
        </>
      );

    case 'maBjj':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#14532D" />
          <circle cx="24" cy="24" r="20" fill="#16A34A" stroke="#BBF7D0" strokeWidth="1.4" />
          {/* Interlocking Grapple Knot + Purple/Black Belt Bar */}
          <circle cx="19" cy="21" r="7" fill="none" stroke="#FACC15" strokeWidth="3.2" />
          <circle cx="29" cy="21" r="7" fill="none" stroke="#FFFFFF" strokeWidth="3.2" />
          <rect x="11.5" y="29" width="25" height="5" rx="1.6" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.1" />
          <rect x="27.5" y="29.6" width="6.5" height="3.8" fill="#DC2626" />
          <line x1="29.5" y1="29.6" x2="29.5" y2="33.4" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="32" y1="29.6" x2="32" y2="33.4" stroke="#FFFFFF" strokeWidth="1.2" />
        </>
      );

    case 'maKungFu':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7F1D1D" />
          <circle cx="24" cy="24" r="20" fill="#B91C1C" stroke="#FACC15" strokeWidth="1.6" />
          {/* Golden Yin-Yang Taiji Medallion & Dragon Flame Accent */}
          <circle cx="24" cy="24" r="12" fill="#FEF9C3" stroke="#F59E0B" strokeWidth="1.8" />
          <path d="M24 12A12 12 0 0 1 24 36A6 6 0 0 1 24 24A6 6 0 0 0 24 12Z" fill="#0F172A" />
          <circle cx="24" cy="18" r="2.2" fill="#0F172A" />
          <circle cx="24" cy="30" r="2.2" fill="#FEF9C3" />
          <circle cx="11.5" cy="14" r="1.8" fill="#FDE047" />
          <circle cx="36.5" cy="34" r="1.8" fill="#FDE047" />
        </>
      );

    case 'tourneyTown':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#065F46" />
          <circle cx="24" cy="24" r="20" fill="#10B981" stroke="#A7F3D0" strokeWidth="1.5" />
          {/* Local Town Arena Banner & Bronze Cup */}
          <path d="M16 14H32V22C32 26.2 28.4 29 24 29C19.6 29 16 26.2 16 22V14Z" fill="#D97706" stroke="#FEF3C7" strokeWidth="1.4" />
          <path d="M16 16H12.5C12.5 20.5 14 23 16 23M32 16H35.5C35.5 20.5 34 23 32 23" fill="none" stroke="#FEF3C7" strokeWidth="2" />
          <rect x="22" y="29" width="4" height="4.5" fill="#B45309" />
          <rect x="17.5" y="33.5" width="13" height="3.2" rx="1.2" fill="#FEF3C7" />
          <text x="24" y="23.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="900">1</text>
        </>
      );

    case 'tourneyProvince':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E3A8A" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" stroke="#BFDBFE" strokeWidth="1.5" />
          {/* Silver Provincial Shield Cup */}
          <path d="M15.5 13H32.5V22.5C32.5 26.8 28.7 29.5 24 29.5C19.3 29.5 15.5 26.8 15.5 22.5V13Z" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M15.5 15.5H12C12 20.5 13.5 23 15.5 23M32.5 15.5H36C36 20.5 34.5 23 32.5 23" fill="none" stroke="#93C5FD" strokeWidth="2.1" />
          <rect x="21.8" y="29.5" width="4.4" height="4.5" fill="#CBD5E1" />
          <rect x="17" y="34" width="14" height="3.2" rx="1.2" fill="#F8FAFC" />
          <polygon points="24,16 25.5,19.4 29.2,19.7 26.4,22 27.3,25.6 24,23.7 20.7,25.6 21.6,22 18.8,19.7 22.5,19.4" fill="#2563EB" />
        </>
      );

    case 'tourneyNational':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#991B1B" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" stroke="#FDE047" strokeWidth="1.6" />
          {/* National Championship Gold Cup & Twin Stars */}
          <path d="M15.5 13H32.5V22.5C32.5 26.8 28.7 29.5 24 29.5C19.3 29.5 15.5 26.8 15.5 22.5V13Z" fill="#FACC15" stroke="#FEF9C3" strokeWidth="1.4" />
          <path d="M15.5 15.5H12C12 20.5 13.5 23 15.5 23M32.5 15.5H36C36 20.5 34.5 23 32.5 23" fill="none" stroke="#FEF08A" strokeWidth="2.2" />
          <rect x="21.8" y="29.5" width="4.4" height="4.5" fill="#EAB308" />
          <rect x="16.5" y="34" width="15" height="3.4" rx="1.2" fill="#FEF08A" />
          <polygon points="24,15.8 25.7,19.3 29.5,19.7 26.6,22.1 27.5,25.8 24,23.8 20.5,25.8 21.4,22.1 18.5,19.7 22.3,19.3" fill="#DC2626" />
        </>
      );

    case 'tourneyGlobal':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#18181B" />
          <circle cx="24" cy="24" r="20" fill="#312E81" stroke="#FACC15" strokeWidth="2" />
          {/* Golden Crowned Globe & Laurel Championship Wreath */}
          <circle cx="24" cy="25.5" r="9.5" fill="#0284C7" stroke="#FDE047" strokeWidth="1.5" />
          <path d="M14.5 25.5H33.5M24 16V35M18 18C20.5 21 20.5 30 18 33M30 18C27.5 21 27.5 30 30 33" fill="none" stroke="#BAE6FD" strokeWidth="1.2" />
          <path d="M16 15.5L18.5 9.5L24 13L29.5 9.5L32 15.5Z" fill="#FACC15" stroke="#FEF08A" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M11.5 29C10 24.5 10.5 19.5 13 16M36.5 29C38 24.5 37.5 19.5 35 16" fill="none" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'appearanceBullying':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#450A0A" />
          <circle cx="24" cy="24" r="20" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="1.5" />
          {/* Fractured hand mirror + harsh jagged bolt */}
          <ellipse cx="22.5" cy="21" rx="9.5" ry="11" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.6" />
          <path d="M22.5 32V38.5" stroke="#FDE68A" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M19 14L23.5 20.5L19.5 24.5L25.5 30.5" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 15.5L23.5 20.5L28.5 22.5" fill="none" stroke="#991B1B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="34.5" cy="14.5" r="4.8" fill="#FEF08A" stroke="#7F1D1D" strokeWidth="1.3" />
          <path d="M34.5 12V15.2M34.5 17.2H34.51" stroke="#991B1B" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'appearanceCyberbully':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#2E1065" />
          <circle cx="24" cy="24" r="20" fill="#6D28D9" stroke="#DDD6FE" strokeWidth="1.5" />
          {/* Smartphone with cracked screen & toxic speech bubble */}
          <rect x="13.5" y="11" width="15" height="26" rx="3" fill="#0F172A" stroke="#C4B5FD" strokeWidth="1.5" />
          <rect x="15.5" y="14.2" width="11" height="18.5" rx="1.4" fill="#38BDF8" />
          <path d="M17.5 17L21.5 22L18.5 25.5L23.5 30.5" fill="none" stroke="#F43F5E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="21" cy="35" r="1.2" fill="#E2E8F0" />
          <path d="M24.5 12H35.5C37 12 38 13.1 38 14.5V20.5C38 21.9 37 23 35.5 23H31L27.5 26.2V23H24.5C23 23 22 21.9 22 20.5V14.5C22 13.1 23 12 24.5 12Z" fill="#F43F5E" stroke="#FFF1F2" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M26 16.5H34M26 19.3H31.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </>
      );

    case 'appearanceLoveLetter':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#881337" />
          <circle cx="24" cy="24" r="20" fill="#FB7185" stroke="#FFE4E6" strokeWidth="1.6" />
          {/* Blush envelope + crimson wax heart seal + sparkles */}
          <rect x="10.5" y="16" width="27" height="19" rx="3" fill="#FFF1F2" stroke="#9F1239" strokeWidth="1.5" />
          <path d="M11.5 17.5L24 26.5L36.5 17.5" fill="none" stroke="#F43F5E" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M24 29.2C24 29.2 19 26.1 19 22.8C19 21 20.4 19.8 22 19.8C23 19.8 23.7 20.4 24 21.1C24.3 20.4 25 19.8 26 19.8C27.6 19.8 29 21 29 22.8C29 26.1 24 29.2 24 29.2Z" fill="#E11D48" stroke="#FFFFFF" strokeWidth="1" />
          <path d="M14 11.5L15 13.5L17 14.5L15 15.5L14 17.5L13 15.5L11 14.5L13 13.5Z" fill="#FDE047" />
          <path d="M35 9.5L35.8 11.2L37.5 12L35.8 12.8L35 14.5L34.2 12.8L32.5 12L34.2 11.2Z" fill="#FEF08A" />
        </>
      );

    case 'appearanceAdmiration':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0C4A6E" />
          <circle cx="24" cy="24" r="20" fill="#0284C7" stroke="#FDE047" strokeWidth="1.8" />
          {/* Radiant starlight crown & glowing diamond burst */}
          <polygon points="24,10 27.6,18.2 36.5,19 29.8,24.8 31.8,33.5 24,28.8 16.2,33.5 18.2,24.8 11.5,19 20.4,18.2" fill="#FACC15" stroke="#FEF9C3" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="24" cy="22.5" r="4" fill="#FFFFFF" opacity="0.92" />
          <path d="M13 13L14.8 14.8M35 13L33.2 14.8M24 34.5V37.5" stroke="#BAE6FD" strokeWidth="1.9" strokeLinecap="round" />
        </>
      );

    case 'appearanceWorkplaceRomance':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E1B4B" />
          <circle cx="24" cy="24" r="20" fill="#4338CA" stroke="#C7D2FE" strokeWidth="1.5" />
          {/* Office badge + rose heart + jealous whisper spark */}
          <rect x="11.5" y="15.5" width="18" height="21" rx="3" fill="#F8FAFC" stroke="#312E81" strokeWidth="1.5" />
          <rect x="17" y="12.5" width="7" height="4" rx="1.3" fill="#F59E0B" />
          <circle cx="20.5" cy="22.5" r="3.4" fill="#6366F1" />
          <path d="M15.5 31.5C15.5 28.8 17.7 27 20.5 27C23.3 27 25.5 28.8 25.5 31.5" fill="#818CF8" />
          <circle cx="33.5" cy="18.5" r="6.2" fill="#F43F5E" stroke="#FFE4E6" strokeWidth="1.4" />
          <path d="M33.5 21.8C33.5 21.8 30.2 19.7 30.2 17.5C30.2 16.3 31.1 15.5 32.1 15.5C32.8 15.5 33.3 15.9 33.5 16.4C33.7 15.9 34.2 15.5 34.9 15.5C35.9 15.5 36.8 16.3 36.8 17.5C36.8 19.7 33.5 21.8 33.5 21.8Z" fill="#FFFFFF" />
          <path d="M31.5 29.5H36.5M33 32.5H37" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'missedChance':
    case 'missed_chance_badge':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#1E293B" stroke="#FBBF24" strokeWidth="1.7" />
          {/* Closing doorway shadow on the right */}
          <path d="M29 10.5H36.5V36.5H29V10.5Z" fill="#0F172A" stroke="#64748B" strokeWidth="1.2" />
          <path d="M29 10.5L35 13V34.5L29 36.5Z" fill="#334155" />
          {/* Glowing golden star ticket drifting past an open silhouette hand */}
          <rect
            x="14"
            y="11.5"
            width="18"
            height="11.5"
            rx="2.4"
            transform="rotate(-16 23 17.2)"
            fill="#F59E0B"
            stroke="#FEF3C7"
            strokeWidth="1.4"
          />
          <polygon
            points="22.5,13 23.8,15.6 26.7,16 24.5,17.9 25.1,20.8 22.5,19.3 19.9,20.8 20.5,17.9 18.3,16 21.2,15.6"
            fill="#FEF9C3"
          />
          {/* Drifting sparkle trail */}
          <circle cx="33.5" cy="14" r="1.4" fill="#FDE68A" />
          <circle cx="36.5" cy="18" r="1.1" fill="#FBBF24" opacity="0.8" />
          {/* Open silhouette hand reaching up too late */}
          <path
            d="M12.5 34.5L15.2 27.2C15.6 26.1 17 26.2 17.2 27.3L17.6 29.8L19.4 25.4C19.8 24.4 21.2 24.7 21.2 25.8L21.1 29.5L23.1 26.4C23.7 25.5 25 26 24.8 27.1L23.5 32.8C23 35.1 21 36.8 18.6 36.8H14.5C13 36.8 12 35.7 12.5 34.5Z"
            fill="#94A3B8"
            stroke="#CBD5E1"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </>
      );

    case 'academicProdigy':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E3A8A" />
          <circle cx="24" cy="24" r="20" fill="#2563EB" stroke="#FDE047" strokeWidth="1.6" />
          {/* Golden Laurel & Graduation Mortarboard + Star Medal */}
          <polygon
            points="24,10.5 37,16.5 24,22.5 11,16.5"
            fill="#0F172A"
            stroke="#FACC15"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M16.5 19.2V25C16.5 27.6 19.9 29.5 24 29.5C28.1 29.5 31.5 27.6 31.5 25V19.2" fill="#1E293B" stroke="#93C5FD" strokeWidth="1.3" />
          <path d="M34.8 17.5V25.5" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="34.8" cy="26.5" r="1.8" fill="#FDE047" />
          <circle cx="24" cy="33.5" r="5.2" fill="#F59E0B" stroke="#FEF9C3" strokeWidth="1.3" />
          <polygon
            points="24,29.8 25.1,32.1 27.6,32.4 25.8,34.1 26.2,36.6 24,35.4 21.8,36.6 22.2,34.1 20.4,32.4 22.9,32.1"
            fill="#FEF9C3"
          />
        </>
      );

    case 'tutoringHustle':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#064E3B" />
          <circle cx="24" cy="24" r="20" fill="#059669" stroke="#A7F3D0" strokeWidth="1.6" />
          {/* Open Textbook + A+ Badge + Gold Coin Stack */}
          <path
            d="M11.5 16C15.5 14.5 20 15 24 17.2C28 15 32.5 14.5 36.5 16V31.5C32.5 30 28 30.5 24 32.8C20 30.5 15.5 30 11.5 31.5V16Z"
            fill="#FFFBEB"
            stroke="#065F46"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="24" y1="17.2" x2="24" y2="32.8" stroke="#D97706" strokeWidth="1.5" />
          <path d="M14.5 20.5H21M14.5 24H20.5M27 20.5H33.5M27 24H32.5" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="34" cy="14" r="5.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.3" />
          <path d="M34 11.2V16.8M32.4 12.8C32.4 12.1 33.1 11.8 34 11.8C34.9 11.8 35.6 12.1 35.6 12.8C35.6 13.7 32.4 13.6 32.4 14.6C32.4 15.3 33.1 15.7 34 15.7C34.9 15.7 35.6 15.3 35.6 14.6" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </>
      );

    case 'scamTrap':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#450A0A" />
          <circle cx="24" cy="24" r="20" fill="#DC2626" stroke="#FCA5A5" strokeWidth="1.6" />
          {/* Phishing Hook Dangling Shiny Bait Coin + Danger Exclamation */}
          <path
            d="M22 9.5V22.5C22 25.8 24.6 28.2 27.8 28.2C31 28.2 33.2 25.8 33.2 22.8V19.5"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <polygon points="33.2,17.2 30.2,21.2 35.5,21.2" fill="#E2E8F0" />
          <circle cx="17.5" cy="29.5" r="6.5" fill="#FACC15" stroke="#92400E" strokeWidth="1.4" />
          <path d="M17.5 26.2V32.8M15.6 27.9C15.6 27 16.4 26.6 17.5 26.6C18.6 26.6 19.4 27 19.4 27.9C19.4 29 15.6 28.9 15.6 30.2C15.6 31.1 16.4 31.5 17.5 31.5C18.6 31.5 19.4 31.1 19.4 30.2" stroke="#78350F" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <polygon points="34,27 39,36 29,36" fill="#FEF08A" stroke="#7F1D1D" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M34 30.2V32.8M34 34.4H34.01" stroke="#7F1D1D" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );

    case 'everydayBlunder':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7C2D12" />
          <circle cx="24" cy="24" r="20" fill="#EA580C" stroke="#FED7AA" strokeWidth="1.6" />
          {/* Overdue Bill / Fine Print Contract with Red Cross & Slipping Coin */}
          <rect
            x="13"
            y="11.5"
            width="19"
            height="24.5"
            rx="2.5"
            fill="#FFF7ED"
            stroke="#9A3412"
            strokeWidth="1.5"
          />
          <path d="M16.5 16.5H28.5M16.5 20.5H28.5M16.5 24.5H23.5" stroke="#FB923C" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M17 28.5L22 33.5M22 28.5L17 33.5" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="33.5" cy="29.5" r="5.8" fill="#EF4444" stroke="#FEF2F2" strokeWidth="1.4" />
          <path d="M33.5 26.5V30M33.5 32.2H33.51" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'headhunterPoach':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E1B4B" />
          <circle cx="24" cy="24" r="20" fill="#4F46E5" stroke="#FDE047" strokeWidth="1.6" />
          {/* Executive Briefcase + Golden Target Crosshair + Crowned Star */}
          <rect x="12.5" y="17.5" width="23" height="16.5" rx="3" fill="#0F172A" stroke="#C7D2FE" strokeWidth="1.5" />
          <path d="M19.5 17.5V15C19.5 13.9 20.4 13 21.5 13H26.5C27.6 13 28.5 13.9 28.5 15V17.5" fill="none" stroke="#FACC15" strokeWidth="2" />
          <circle cx="24" cy="25.8" r="5.2" fill="none" stroke="#FDE047" strokeWidth="1.6" />
          <circle cx="24" cy="25.8" r="2" fill="#34D399" />
          <path d="M24 19V21.5M24 30.1V32.5M17.2 25.8H19.7M28.3 25.8H30.8" stroke="#FDE047" strokeWidth="1.5" strokeLinecap="round" />
        </>
      );

    case 'fumbled_chance_badge':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#450A0A" />
          <circle cx="24" cy="24" r="20" fill="#B91C1C" stroke="#FB923C" strokeWidth="1.8" />
          {/* Shattered / cracked trophy breaking apart with jagged red-orange impact sparks */}
          <path
            d="M14 14H22.8L20.8 19.2L23.2 22.5L20.5 27.5C16.8 26.8 14 23.6 14 19.6V14Z"
            fill="#FDBA74"
            stroke="#7C2D12"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M25.6 14H34V19.6C34 23.5 31.3 26.6 27.7 27.4L25.4 22.6L27.5 18.8L25.6 14Z"
            fill="#FB923C"
            stroke="#7C2D12"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Trophy handles & cracked base */}
          <path d="M14 16H11C11 19.2 12.2 21.4 14.3 22" fill="none" stroke="#FED7AA" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M34 16H37C37 19.2 35.8 21.4 33.7 22" fill="none" stroke="#FED7AA" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="21.5" y="27.5" width="5" height="5" fill="#EA580C" />
          <rect x="16.5" y="32.2" width="15" height="3.8" rx="1.4" fill="#431407" stroke="#FDBA74" strokeWidth="1.2" />
          {/* Jagged fracture lightning & flying orange impact shards */}
          <path d="M24.2 11.5L22.2 18.2L25.6 21.6L23 28" fill="none" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="10.5,11 13,12.5 11.2,14.2" fill="#FEF08A" />
          <polygon points="37.5,11 35,12.8 36.8,14.5" fill="#FDE047" />
          <path d="M11 28.5L13.5 27M37 28.5L34.5 27" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'scammed_badge':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#2E1065" />
          <circle cx="24" cy="24" r="20" fill="#6B21A8" stroke="#E879F9" strokeWidth="1.8" />
          {/* Masked deceiver silhouette + sliced coin + neon fuchsia warning */}
          <path
            d="M12.5 19.5C15.5 15 32.5 15 35.5 19.5C34.2 23.4 30.8 25.2 27.4 24.4L24 22.6L20.6 24.4C17.2 25.2 13.8 23.4 12.5 19.5Z"
            fill="#1E1B4B"
            stroke="#F0ABFC"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <ellipse cx="18.8" cy="20.2" rx="2.3" ry="1.3" fill="#F472B6" />
          <ellipse cx="29.2" cy="20.2" rx="2.3" ry="1.3" fill="#F472B6" />
          {/* Sliced coin at bottom left */}
          <path d="M13 31.8A5.5 5.5 0 0 1 21.4 27.1L14.8 34.4A5.5 5.5 0 0 1 13 31.8Z" fill="#FACC15" stroke="#854D0E" strokeWidth="1.2" />
          <path d="M23.5 29.1A5.5 5.5 0 0 1 16.9 36.4L23.5 29.1Z" fill="#FDE047" stroke="#854D0E" strokeWidth="1.2" />
          {/* Warning triangle on bottom right */}
          <polygon points="32.5,25.5 38.5,36 26.5,36" fill="#F0ABFC" stroke="#4A044E" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M32.5 29.2V32.2M32.5 34.1H32.51" stroke="#4A044E" strokeWidth="1.9" strokeLinecap="round" />
        </>
      );

    case 'opportunityEquity':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#064E3B" />
          <circle cx="24" cy="24" r="20" fill="#059669" stroke="#FDE047" strokeWidth="1.7" />
          {/* Golden seed equity share certificate + soaring emerald arrow + starburst */}
          <rect x="11.5" y="13.5" width="22" height="22" rx="3" fill="#ECFDF5" stroke="#065F46" strokeWidth="1.5" />
          <path d="M15 29.5L20 24.5L23.8 27.2L30.2 19.2" fill="none" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="31.5,17.5 26.8,18.4 30.2,22" fill="#059669" />
          <path d="M15 17.5H23" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="34.5" cy="14" r="5.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.3" />
          <polygon
            points="34.5,10.5 35.6,12.8 38.1,13.1 36.3,14.8 36.7,17.2 34.5,16 32.3,17.2 32.7,14.8 30.9,13.1 33.4,12.8"
            fill="#FEF9C3"
          />
        </>
      );

    case 'fleaMarketTreasure':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#78350F" />
          <circle cx="24" cy="24" r="20" fill="#D97706" stroke="#FEF08A" strokeWidth="1.7" />
          {/* Vintage wooden estate chest with gleaming antique golden pocket watch & gem */}
          <rect x="11.5" y="21.5" width="25" height="14" rx="2.5" fill="#92400E" stroke="#FDE68A" strokeWidth="1.4" />
          <path d="M11.5 21.5L14.5 14.5H33.5L36.5 21.5Z" fill="#B45309" stroke="#FDE68A" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="24" cy="23.5" r="6.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
          <circle cx="24" cy="23.5" r="4.3" fill="#FEF9C3" />
          <path d="M24 20.5V23.5L26.2 24.8" fill="none" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M24 10V13M16 11.5L17.8 13.8M32 11.5L30.2 13.8" stroke="#FEF08A" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'liveAuditionSpotlight':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#312E81" />
          <circle cx="24" cy="24" r="20" fill="#4F46E5" stroke="#FDE047" strokeWidth="1.7" />
          {/* Dramatic golden spotlight cone + stage microphone + breakout star */}
          <polygon points="24,9.5 11.5,35.5 36.5,35.5" fill="#FDE047" opacity="0.28" />
          <rect x="20.5" y="13.5" width="7" height="11.5" rx="3.5" fill="#E2E8F0" stroke="#1E1B4B" strokeWidth="1.4" />
          <path d="M21 17.2H27M21 20.2H27" stroke="#64748B" strokeWidth="1.2" />
          <path d="M17.5 22.5C17.5 26.2 20.4 29 24 29C27.6 29 30.5 26.2 30.5 22.5" fill="none" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 29V34.5M19.5 34.5H28.5" stroke="#FACC15" strokeWidth="2.1" strokeLinecap="round" />
          <polygon
            points="35,12 36.1,14.4 38.7,14.7 36.8,16.5 37.3,19.1 35,17.8 32.7,19.1 33.2,16.5 31.3,14.7 33.9,14.4"
            fill="#FDE047"
          />
        </>
      );

    case 'vipElevatorPitch':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#0F172A" />
          <circle cx="24" cy="24" r="20" fill="#0284C7" stroke="#FDE047" strokeWidth="1.7" />
          {/* Brushed gold penthouse elevator doors parting to reveal upward rocket pitch */}
          <rect x="12.5" y="13" width="23" height="23" rx="2.5" fill="#0F172A" stroke="#FDE047" strokeWidth="1.5" />
          <rect x="12.5" y="13" width="6.5" height="23" rx="1.5" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.2" />
          <rect x="29" y="13" width="6.5" height="23" rx="1.5" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.2" />
          {/* Penthouse UP chevron indicator */}
          <polygon points="24,8.8 27.5,12.2 20.5,12.2" fill="#34D399" />
          {/* Rising rocket / golden growth arrow inside */}
          <path d="M24 31.5V19.5M24 19.5L20.5 23.2M24 19.5L27.5 23.2" fill="none" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="32" r="2" fill="#FDE047" />
        </>
      );

    case 'school_gym_bully_badge':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#7F1D1D" />
          <circle cx="24" cy="24" r="20" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="1.7" />
          {/* School gym pitched roofline & back-wall concrete alley silhouette */}
          <path
            d="M9.5 21.5L24 11.5L38.5 21.5V35.5H9.5V21.5Z"
            fill="#1E293B"
            stroke="#F87171"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Gym high windows */}
          <rect x="14" y="19.5" width="4.5" height="3.2" rx="0.8" fill="#FDE68A" opacity="0.85" />
          <rect x="21.75" y="19.5" width="4.5" height="3.2" rx="0.8" fill="#FDE68A" opacity="0.85" />
          <rect x="29.5" y="19.5" width="4.5" height="3.2" rx="0.8" fill="#FDE68A" opacity="0.85" />
          {/* Crimson-amber clash impact burst behind the gym */}
          <polygon
            points="24,22.2 26.2,26.1 30.8,24.8 27.9,28.7 31.4,32.2 26.3,31.3 24,35.6 21.7,31.3 16.6,32.2 20.1,28.7 17.2,24.8 21.8,26.1"
            fill="#F97316"
            stroke="#FEF08A"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          {/* Bold warning exclamation mark inside burst */}
          <path d="M24 25.5V29.6" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="24" cy="32.2" r="1.35" fill="#FFFFFF" />
          {/* Top-right alert beacon */}
          <circle cx="35.5" cy="12.5" r="4.2" fill="#FACC15" stroke="#7F1D1D" strokeWidth="1.3" />
          <path d="M35.5 10.4V12.9" stroke="#7F1D1D" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="35.5" cy="14.5" r="0.85" fill="#7F1D1D" />
        </>
      );

    case 'parentMemorial':
      return (
        <>
          <circle cx="24" cy="24" r="23" fill="#1E293B" />
          <circle cx="24" cy="24" r="20" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Memorial candle & white lily silhouette */}
          <rect x="19" y="21" width="10" height="16" rx="2" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" />
          <path d="M19 25.5C21.5 27 26.5 27 29 25.5" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />
          <path d="M24 11.5C26.2 14.5 27.2 16.5 27.2 18.2C27.2 20 25.8 21.2 24 21.2C22.2 21.2 20.8 20 20.8 18.2C20.8 16.5 21.8 14.5 24 11.5Z" fill="#FBBF24" />
          <path d="M24 14.5C25 16.2 25.4 17.4 25.4 18.4C25.4 19.3 24.8 19.9 24 19.9C23.2 19.9 22.6 19.3 22.6 18.4C22.6 17.4 23 16.2 24 14.5Z" fill="#FEF08A" />
          {/* Gentle memorial ribbon arch */}
          <path d="M12.5 34.5C15.5 38.5 32.5 38.5 35.5 34.5" fill="none" stroke="#E2E8F0" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
  }
}


