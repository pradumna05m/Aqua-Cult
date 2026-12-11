import React from 'react';
import { Bell, Home, Plus, PlusCircle, User } from 'lucide-react';
import type { TabId } from '../types';
import type { Translations } from '../i18n';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  alertCount: number;
  t: Translations;
}

export function BottomNav({
  activeTab,
  onSelectTab,
  alertCount,
  t,
}: BottomNavProps) {
  const renderTab = (
    id: TabId,
    label: string,
    Icon: React.ComponentType<{ className?: string }>
  ) => {
    const active = activeTab === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => onSelectTab(id)}
        aria-current={active ? 'page' : undefined}
        className="min-h-[52px] min-w-[44px] flex items-center justify-center transition-transform duration-150 active:scale-[0.96] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19d3da]"
      >
        <span
          className={`flex flex-col items-center justify-center gap-0.5 rounded-full px-3 py-1.5 transition-colors duration-150 ${
            active
              ? 'bg-[#19d3da]/22 text-[#4fd8e8] border border-[#19d3da]/35'
              : 'text-[#cfeaf0] hover:text-white'
          }`}
        >
          <span className="relative flex items-center justify-center">
            <Icon className="w-5 h-5" aria-hidden="true" />
            {id === 'alerts' && alertCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#ff5d5d] text-white text-[10px] font-bold flex items-center justify-center tabular-nums leading-none shadow-sm">
                {alertCount}
              </span>
            )}
          </span>
          <span
            className={`text-[10px] leading-tight whitespace-nowrap truncate max-w-[60px] ${
              active ? 'font-bold' : 'font-medium'
            }`}
          >
            {label}
          </span>
        </span>
      </button>
    );
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-3 left-3 right-3 z-40 max-w-5xl mx-auto rounded-[26px] bg-[#042135]/78 dark:bg-[#051d30]/74 backdrop-blur-[16px] border border-white/22 shadow-[0_14px_34px_rgba(2,14,24,0.55),inset_0_1px_0_rgba(255,255,255,0.16)] pb-safe"
    >
      <div className="relative grid grid-cols-5 h-[76px] items-center px-1">
        {renderTab('home', t.nav.home, Home)}
        {renderTab('reading', t.nav.reading, PlusCircle)}

        {/* Center floating coral gradient "+" button */}
        <div className="relative flex items-center justify-center h-full">
          <button
            type="button"
            onClick={() => onSelectTab('reading')}
            aria-label={t.nav.reading}
            className="btn-coral-fab absolute -top-6 w-[60px] h-[60px] rounded-full flex items-center justify-center ring-4 ring-[#031a2b]/75 transition-transform duration-150 active:scale-[0.94] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8a65]"
          >
            <Plus className="w-7 h-7 stroke-[2.5]" aria-hidden="true" />
          </button>
        </div>

        {renderTab('alerts', t.nav.alerts, Bell)}
        {renderTab('profile', t.nav.profile, User)}
      </div>
    </nav>
  );
}
