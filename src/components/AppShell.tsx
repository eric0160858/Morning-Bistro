import React from 'react';
import { MemberState, ScreenId } from '../types';

interface DesktopTopBarProps {
  currentScreen: ScreenId;
  cartCount: number;
  member: MemberState;
  onNavigate: (screen: ScreenId) => void;
}

export function DesktopTopBar({
  currentScreen,
  cartCount,
  member,
  onNavigate,
}: DesktopTopBarProps) {
  const navItems: { id: ScreenId; label: string }[] = [
    { id: 'home', label: '首頁探索' },
    { id: 'menu', label: '完整菜單' },
    { id: 'tracking', label: '訂單追蹤' },
    { id: 'review', label: '三方互評' },
  ];

  return (
    <header className="hidden md:flex sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="w-full max-w-5xl mx-auto px-gutter-xl h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-headline text-title-lg text-light-on-surface tracking-tight whitespace-nowrap shrink-0 cursor-pointer hover:text-light-primary transition-colors"
        >
          晨光食肆
        </button>

        <nav aria-label="桌面版主導覽" className="flex items-center gap-6">
          {navItems.map((item) => {
            const active = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`font-body text-label-lg whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'text-light-primary border-light-primary'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className={`font-body text-label-lg whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentScreen === 'login'
                ? 'text-light-primary border-light-primary'
                : 'text-light-on-surface-variant border-transparent hover:text-light-on-surface'
            }`}
          >
            {member.isLoggedIn ? `會員 · ${member.points}點` : '體驗會員'}
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('cart')}
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-body text-label-md hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span className="tabular-nums">購物車 ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}

interface MobileBottomNavProps {
  currentScreen: ScreenId;
  cartCount: number;
  onNavigate: (screen: ScreenId) => void;
}

export function MobileBottomNav({
  currentScreen,
  cartCount,
  onNavigate,
}: MobileBottomNavProps) {
  const tabs: { id: ScreenId; label: string; icon: string; isOrders?: boolean }[] = [
    { id: 'home', label: '首頁', icon: 'home' },
    { id: 'menu', label: '菜單', icon: 'restaurant_menu' },
    { id: 'cart', label: '購物車', icon: 'shopping_bag' },
    { id: 'tracking', label: '訂單', icon: 'receipt_long', isOrders: true },
  ];

  return (
    <nav
      aria-label="主要導覽"
      className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-gutter-lg py-gutter-xs"
    >
      <div className="grid grid-cols-4 items-center">
        {tabs.map((tab) => {
          const active =
            currentScreen === tab.id || (tab.isOrders && currentScreen === 'review');
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center gap-0.5 py-gutter-xs transition-colors cursor-pointer ${
                active
                  ? 'text-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-headline-md ${
                  active ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              {tab.id === 'cart' && cartCount > 0 && (
                <span className="absolute top-0 right-5 min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-sm tabular-nums flex items-center justify-center">
                  {cartCount}
                </span>
              )}
              <span className="font-body text-label-sm">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

interface ToastBannerProps {
  message: string | null;
}

export function ToastBanner({ message }: ToastBannerProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 px-gutter-lg py-gutter-sm rounded-full bg-brand-navy text-light-on-primary shadow-lg flex items-center gap-gutter-sm whitespace-nowrap"
    >
      <span
        className="material-symbols-outlined text-body-lg text-brand-terracotta"
        aria-hidden="true"
      >
        check_circle
      </span>
      <span className="font-body text-label-md">{message}</span>
    </div>
  );
}

interface AppShellProps {
  children: React.ReactNode;
  currentScreen: ScreenId;
  cartCount: number;
  member: MemberState;
  showMobileBottomNav?: boolean;
  toastMessage: string | null;
  onNavigate: (screen: ScreenId) => void;
}

export function AppShell({
  children,
  currentScreen,
  cartCount,
  member,
  showMobileBottomNav = false,
  toastMessage,
  onNavigate,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex flex-col">
      <aside className="bg-brand-navy text-white text-center py-2 px-2 text-[13px] font-semibold">課堂體驗版　·　模擬點餐，不扣款、不出餐</aside>
      <DesktopTopBar
        currentScreen={currentScreen}
        cartCount={cartCount}
        member={member}
        onNavigate={onNavigate}
      />

      <div
        className={`w-full max-w-md md:max-w-5xl mx-auto flex-1 flex flex-col ${
          showMobileBottomNav ? 'pb-20 md:pb-12' : 'pb-12'
        }`}
      >
        {children}
      </div>

      {showMobileBottomNav && (
        <MobileBottomNav
          currentScreen={currentScreen}
          cartCount={cartCount}
          onNavigate={onNavigate}
        />
      )}

      <ToastBanner message={toastMessage} />
    </div>
  );
}
