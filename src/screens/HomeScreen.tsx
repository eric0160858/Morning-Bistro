import { useState } from 'react';
import { MENU_ITEMS, STORE_BRANCHES } from '../data/menuData';
import { FulfillmentMode, MemberState, MenuCategory, MenuItem, ScreenId, StoreBranch } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface HomeScreenProps {
  selectedStore: StoreBranch;
  fulfillmentMode: FulfillmentMode;
  member: MemberState;
  onSelectStore: (store: StoreBranch) => void;
  onChangeMode: (mode: FulfillmentMode) => void;
  onQuickAdd: (item: MenuItem) => void;
  onOpenCustomize: (item: MenuItem) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function HomeScreen({
  selectedStore,
  fulfillmentMode,
  member,
  onSelectStore,
  onChangeMode,
  onQuickAdd,
  onOpenCustomize,
  onNavigate,
}: HomeScreenProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | MenuCategory>('all');
  const [storeMenuOpen, setStoreMenuOpen] = useState(false);

  const featuredSlides = MENU_ITEMS.filter((i) => i.isFeaturedSlide);
  const chefSignatures = MENU_ITEMS.filter(
    (i) => i.isChefSignature && (categoryFilter === 'all' || i.category === categoryFilter),
  );
  const popularPairings = MENU_ITEMS.filter(
    (i) => i.isPopularPairing && (categoryFilter === 'all' || i.category === categoryFilter),
  );
  const extraCategoryDishes =
    categoryFilter === 'all'
      ? []
      : MENU_ITEMS.filter(
          (i) => i.category === categoryFilter && !i.isChefSignature && !i.isPopularPairing,
        );

  const etaText =
    fulfillmentMode === 'pickup'
      ? `預計取餐：${selectedStore.pickupEta}`
      : `預計外送：${selectedStore.deliveryEta}`;

  const getBadgeStyle = (variant?: 'primary' | 'tertiary' | 'secondary') => {
    if (variant === 'tertiary') return 'bg-light-tertiary text-light-on-tertiary';
    if (variant === 'secondary') return 'bg-light-secondary text-light-on-secondary';
    return 'bg-light-primary text-light-on-primary';
  };

  return (
    <>
      {/* Mobile Top App Shell Header */}
      <header className="md:hidden sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant px-page-margin py-gutter-sm flex flex-col gap-gutter-xs">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="relative flex items-center gap-gutter-sm min-w-0">
            <div className="w-9 h-9 rounded-full bg-brand-navy text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                restaurant
              </span>
            </div>
            <div className="min-w-0">
              <p className="font-body text-label-sm text-light-on-surface-variant truncate">
                晨光食肆 · 單一品牌直營
              </p>
              <button
                type="button"
                onClick={() => setStoreMenuOpen((v) => !v)}
                aria-expanded={storeMenuOpen}
                className="flex items-center gap-0.5 text-left cursor-pointer"
              >
                <span className="font-headline text-title-md text-light-on-surface truncate">
                  {selectedStore.name}
                </span>
                <span
                  className="material-symbols-outlined text-body-lg text-light-primary"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
            </div>

            {storeMenuOpen && (
              <div className="absolute top-12 left-0 w-64 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-gutter-xs z-40">
                {STORE_BRANCHES.map((branch) => {
                  const active = branch.id === selectedStore.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => {
                        onSelectStore(branch);
                        setStoreMenuOpen(false);
                      }}
                      className={`w-full text-left px-gutter-md py-gutter-sm rounded-md flex flex-col gap-0.5 transition-colors cursor-pointer ${
                        active
                          ? 'bg-light-surface-container text-light-primary'
                          : 'hover:bg-light-surface-container-low text-light-on-surface'
                      }`}
                    >
                      <span className="font-headline text-label-lg">{branch.name}</span>
                      <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {branch.address}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div
            role="tablist"
            aria-label="取餐方式"
            className="inline-flex items-center p-1 rounded-full bg-light-surface-container-high border border-light-outline-variant gap-1 shrink-0"
          >
            <button
              role="tab"
              type="button"
              aria-selected={fulfillmentMode === 'pickup'}
              onClick={() => onChangeMode('pickup')}
              className={`px-gutter-md py-1 rounded-full font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                fulfillmentMode === 'pickup'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              外帶自取
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={fulfillmentMode === 'delivery'}
              onClick={() => onChangeMode('delivery')}
              className={`px-gutter-md py-1 rounded-full font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                fulfillmentMode === 'delivery'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              外送到府
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-body-sm text-light-on-surface-variant">
          <div className="flex items-center gap-gutter-xs">
            <span
              className="material-symbols-outlined text-body-md text-light-tertiary"
              aria-hidden="true"
            >
              schedule
            </span>
            <span className="font-body text-body-sm">{etaText}</span>
          </div>
          <span className="font-mono text-mono-sm text-light-primary tabular-nums">
            營業中 {selectedStore.hours}
          </span>
        </div>
      </header>

      {/* Desktop Sub-Toolbar for Store & Fulfillment Mode */}
      <div className="hidden md:flex items-center justify-between gap-gutter-lg px-gutter-xl pt-gutter-lg">
        <div className="relative flex items-center gap-gutter-md">
          <div className="w-10 h-10 rounded-full bg-brand-navy text-light-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              storefront
            </span>
          </div>
          <div>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => setStoreMenuOpen((v) => !v)}
                className="inline-flex items-center gap-gutter-xs font-headline text-title-lg text-light-on-surface hover:text-light-primary cursor-pointer"
              >
                <span>{selectedStore.name}</span>
                <span className="material-symbols-outlined text-title-md text-light-primary">
                  expand_more
                </span>
              </button>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                · 單一品牌直營 · 營業中 {selectedStore.hours}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {selectedStore.address} · {etaText}
            </p>
          </div>

          {storeMenuOpen && (
            <div className="absolute top-12 left-0 w-72 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-gutter-xs z-40">
              {STORE_BRANCHES.map((branch) => {
                const active = branch.id === selectedStore.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => {
                      onSelectStore(branch);
                      setStoreMenuOpen(false);
                    }}
                    className={`w-full text-left px-gutter-md py-gutter-sm rounded-md flex flex-col gap-0.5 transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-surface-container text-light-primary'
                        : 'hover:bg-light-surface-container-low text-light-on-surface'
                    }`}
                  >
                    <span className="font-headline text-label-lg">{branch.name}</span>
                    <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                      {branch.address}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div
          role="tablist"
          aria-label="取餐方式"
          className="inline-flex items-center p-1 rounded-full bg-light-surface-container-high border border-light-outline-variant gap-1 shrink-0"
        >
          <button
            role="tab"
            type="button"
            aria-selected={fulfillmentMode === 'pickup'}
            onClick={() => onChangeMode('pickup')}
            className={`px-gutter-lg py-gutter-xs rounded-full font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
              fulfillmentMode === 'pickup'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            外帶自取
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={fulfillmentMode === 'delivery'}
            onClick={() => onChangeMode('delivery')}
            className={`px-gutter-lg py-gutter-xs rounded-full font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
              fulfillmentMode === 'delivery'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            外送到府
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 px-page-margin md:px-gutter-xl pt-gutter-lg flex flex-col gap-gutter-xl">
        {/* Swipeable Featured Menu Carousel */}
        <section aria-label="左右滑動瀏覽精選菜單" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-body text-label-md text-light-on-surface-variant">
              左滑瀏覽精選菜單
            </span>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-gutter-xs font-body text-label-md text-light-primary hover:underline cursor-pointer"
            >
              <span>全部菜單</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="flex items-stretch gap-gutter-md overflow-x-auto snap-x snap-mandatory pb-gutter-xs md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible">
            {featuredSlides.map((slide, index) => (
              <div
                key={slide.id}
                onClick={() => onOpenCustomize(slide)}
                className="relative w-[88%] md:w-auto shrink-0 snap-start rounded-lg overflow-hidden border border-light-outline-variant bg-brand-navy cursor-pointer group"
              >
                <ResilientImage
                  src={slide.imageUrl}
                  alt={slide.name}
                  className="w-full h-52 md:h-56 object-cover group-hover:scale-[1.02] transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/60 to-transparent flex flex-col justify-end p-gutter-lg gap-gutter-xs">
                  {slide.badge && (
                    <span
                      className={`inline-flex self-start items-center px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm ${getBadgeStyle(
                        slide.badgeVariant,
                      )}`}
                    >
                      {slide.badge}
                    </span>
                  )}
                  {index === 0 ? (
                    <h1 className="font-headline text-headline-lg-mobile text-light-on-primary text-balance">
                      {slide.id === 'matsusaka-bento' ? '炙燒松阪豬職人定食' : slide.name}
                    </h1>
                  ) : (
                    <h2 className="font-headline text-headline-lg-mobile text-light-on-primary text-balance">
                      {slide.name}
                    </h2>
                  )}
                  <div className="flex items-center justify-between gap-gutter-sm mt-gutter-xs">
                    <p className="font-body text-body-sm text-light-inverse-on-surface line-clamp-1">
                      {slide.shortDesc}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickAdd(slide);
                      }}
                      className="shrink-0 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                    >
                      <span className="font-mono text-mono-sm tabular-nums">NT${slide.price}</span>
                      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Service Links (Member Login, Live Tracking, 3-Way Review) */}
        <section aria-label="會員與訂單服務">
          <div className="grid grid-cols-3 gap-gutter-sm md:gap-gutter-md items-stretch">
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm md:p-gutter-md flex flex-col md:flex-row items-center justify-center md:justify-start text-center md:text-left gap-gutter-xs md:gap-gutter-md hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  person
                </span>
              </div>
              <div>
                <span className="font-body text-label-md md:text-label-lg text-light-on-surface block">
                  {member.isLoggedIn ? `${member.displayName} (${member.points}點)` : '體驗會員'}
                </span>
                <span className="hidden md:block font-body text-body-sm text-light-on-surface-variant">
                  累點回饋與專屬優惠
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('tracking')}
              className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm md:p-gutter-md flex flex-col md:flex-row items-center justify-center md:text-left text-center gap-gutter-xs md:gap-gutter-md hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-light-surface-container text-light-tertiary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  two_wheeler
                </span>
              </div>
              <div>
                <span className="font-body text-label-md md:text-label-lg text-light-on-surface block">
                  訂單追蹤
                </span>
                <span className="hidden md:block font-body text-body-sm text-light-on-surface-variant">
                  模擬配送與外送員聯繫
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('review')}
              className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm md:p-gutter-md flex flex-col md:flex-row items-center justify-center md:text-left text-center gap-gutter-xs md:gap-gutter-md hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  rate_review
                </span>
              </div>
              <div>
                <span className="font-body text-label-md md:text-label-lg text-light-on-surface block">
                  三方互評
                </span>
                <span className="hidden md:block font-body text-body-sm text-light-on-surface-variant">
                  送達評分領 10 點會員點數
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Category Quick-Filter Chips */}
        <section aria-label="餐點分類">
          <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar">
            {[
              { id: 'all' as const, label: '人氣推薦' },
              { id: 'bento' as const, label: '職人定食' },
              { id: 'side' as const, label: '手作小點' },
              { id: 'drink' as const, label: '特色茶飲' },
            ].map((cat) => {
              const selected = categoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`shrink-0 inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full font-body text-label-md transition-colors cursor-pointer ${
                    selected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Chef's Signatures Grid */}
        {chefSignatures.length > 0 && (
          <section aria-label="主廚招牌推薦" className="flex flex-col gap-gutter-md">
            <div className="flex items-baseline justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                主廚招牌推薦
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="font-body text-label-md text-light-primary hover:underline cursor-pointer"
              >
                查看完整菜單
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md items-stretch">
              {chefSignatures.map((dish) => (
                <article
                  key={dish.id}
                  onClick={() => onOpenCustomize(dish)}
                  className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-sm flex flex-col justify-between gap-gutter-sm hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <ResilientImage
                      src={dish.imageUrl}
                      alt={dish.name}
                      className="w-full h-28 md:h-36 object-cover rounded-md"
                    />
                    <header>
                      <h3 className="font-headline text-title-md text-light-on-surface">
                        {dish.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                        {dish.shortDesc}
                      </p>
                    </header>
                  </div>
                  <footer className="flex items-center justify-between gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant">
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      NT${dish.price}
                    </span>
                    <button
                      type="button"
                      aria-label={`加入${dish.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickAdd(dish);
                      }}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary text-light-on-primary hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Daily Popular Pairing List */}
        {(popularPairings.length > 0 || extraCategoryDishes.length > 0) && (
          <section aria-label="今日熱銷單點" className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">今日熱銷加點</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {[...popularPairings, ...extraCategoryDishes].map((dish) => (
                <article
                  key={dish.id}
                  onClick={() => onOpenCustomize(dish)}
                  className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  <ResilientImage
                    src={dish.imageUrl}
                    alt={dish.name}
                    className="w-20 h-20 object-cover rounded-md shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                    <div className="flex items-center gap-gutter-xs">
                      <h3 className="font-headline text-title-md text-light-on-surface">
                        {dish.name}
                      </h3>
                      {dish.id === 'karaage' && (
                        <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-primary font-body text-label-sm">
                          Top 1
                        </span>
                      )}
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {dish.fullDesc}
                    </p>
                    <div className="flex items-center justify-between mt-gutter-xs">
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                        NT${dish.price}
                      </span>
                      <button
                        type="button"
                        aria-label={`加入${dish.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickAdd(dish);
                        }}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary text-light-on-primary hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          add
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
