import { useState } from 'react';
import { MENU_ITEMS } from '../data/menuData';
import { FulfillmentMode, MenuCategory, MenuItem, StoreBranch } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface MenuScreenProps {
  selectedStore: StoreBranch;
  fulfillmentMode: FulfillmentMode;
  onToggleMode: () => void;
  onOpenCustomize: (item: MenuItem) => void;
}

const SECTIONS: { cat: MenuCategory; title: string; subtitle?: string }[] = [
  { cat: 'bento', title: '職人定食', subtitle: '均附越光米與味噌湯' },
  { cat: 'donburi', title: '燒肉丼飯', subtitle: '直火現烤 · 附味噌湯' },
  { cat: 'side', title: '手作小點' },
  { cat: 'drink', title: '特色茶飲' },
];

const TABS: { id: 'all' | MenuCategory; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'bento', label: '職人定食' },
  { id: 'donburi', label: '燒肉丼飯' },
  { id: 'side', label: '手作小點' },
  { id: 'drink', label: '特色茶飲' },
];

export function MenuScreen({
  selectedStore,
  fulfillmentMode,
  onToggleMode,
  onOpenCustomize,
}: MenuScreenProps) {
  const [activeTab, setActiveTab] = useState<'all' | MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const q = searchQuery.trim().toLowerCase();

  const visibleSections = SECTIONS.filter((sec) => activeTab === 'all' || sec.cat === activeTab)
    .map((sec) => ({
      ...sec,
      items: MENU_ITEMS.filter(
        (item) =>
          item.category === sec.cat &&
          (!q ||
            item.name.toLowerCase().includes(q) ||
            item.shortDesc.toLowerCase().includes(q) ||
            item.fullDesc.toLowerCase().includes(q)),
      ),
    }))
    .filter((sec) => sec.items.length > 0);

  return (
    <>
      {/* Mobile Header + Search + Category Tabs */}
      <header className="sticky top-0 md:top-16 z-30 bg-light-surface border-b border-light-outline-variant px-page-margin md:px-gutter-xl py-gutter-md flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm md:hidden">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <div className="w-9 h-9 rounded-full bg-brand-navy text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                restaurant
              </span>
            </div>
            <div className="min-w-0">
              <p className="font-body text-label-sm text-light-on-surface-variant">
                晨光食肆 · 完整菜單
              </p>
              <h1 className="font-headline text-title-md text-light-on-surface">
                {selectedStore.name}
              </h1>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleMode}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-label-md text-light-on-surface cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-body-md text-light-primary"
              aria-hidden="true"
            >
              {fulfillmentMode === 'pickup' ? 'storefront' : 'two_wheeler'}
            </span>
            {fulfillmentMode === 'pickup' ? '外帶自取' : '外送到府'}
          </button>
        </div>

        {/* Search + Desktop Fulfillment Row */}
        <div className="flex flex-col md:flex-row md:items-center gap-gutter-md">
          <div className="relative flex-1">
            <span
              className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋定食、飯糰或茶飲..."
              className="w-full pl-10 pr-4 py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={onToggleMode}
            className="hidden md:inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-label-md text-light-on-surface shrink-0 hover:bg-light-surface-container cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-body-md text-light-primary"
              aria-hidden="true"
            >
              {fulfillmentMode === 'pickup' ? 'storefront' : 'two_wheeler'}
            </span>
            <span>
              {selectedStore.name} · {fulfillmentMode === 'pickup' ? '外帶自取' : '外送到府'}
            </span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar"
          role="tablist"
          aria-label="菜單分類"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 px-gutter-lg py-gutter-xs rounded-full font-body text-label-md transition-colors cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-low'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Menu List */}
      <main className="flex-1 px-page-margin md:px-gutter-xl pt-gutter-lg flex flex-col gap-gutter-xl">
        {visibleSections.length === 0 ? (
          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-headline-lg-mobile text-light-on-surface-variant"
              aria-hidden="true"
            >
              search_off
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant">
              找不到符合「{searchQuery}」的餐點
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTab('all');
              }}
              className="font-body text-label-md text-light-primary hover:underline cursor-pointer"
            >
              顯示全部餐點
            </button>
          </div>
        ) : (
          visibleSections.map((sec) => (
            <section key={sec.cat} className="flex flex-col gap-gutter-md">
              <div className="flex items-baseline justify-between">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {sec.title}
                </h2>
                {sec.subtitle && (
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {sec.subtitle}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                {sec.items.map((item) => (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onOpenCustomize(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpenCustomize(item);
                      }
                    }}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-md shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                      <div className="flex items-center gap-gutter-xs">
                        <h3 className="font-headline text-title-md text-light-on-surface">
                          {item.name}
                        </h3>
                        {(item.badge === '人氣' || item.badge === '新登場') && (
                          <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-primary font-body text-label-sm">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {item.shortDesc}
                      </p>
                      <div className="flex items-center justify-between mt-gutter-xs">
                        <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                          NT${item.price}
                        </span>
                        <span className="font-body text-label-md text-light-primary">
                          客製化點餐
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </main>
    </>
  );
}
