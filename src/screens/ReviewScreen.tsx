import { useState } from 'react';
import { COURIER_AVATAR_IMAGE } from '../data/menuData';
import { OrderRecord, ScreenId, StoreBranch } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface ReviewScreenProps {
  order: OrderRecord;
  selectedStore: StoreBranch;
  onSubmitReviewSuccess: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const COURIER_TAGS = [
  '穩如泰山沒灑湯',
  '定位精準秒找到',
  '比預計還早到',
  '態度客氣滿分',
  '迷路繞了一下',
];

const STORE_TAGS = ['肉量誠意滿滿', '防漏包裝超穩', '送到還是酥脆', '飯量偏少'];

const TIP_OPTIONS = [
  { label: '先不用', amount: 0 },
  { label: '+NT$20', amount: 20 },
  { label: '+NT$50', amount: 50 },
];

export function ReviewScreen({
  order,
  selectedStore,
  onSubmitReviewSuccess,
  onNavigate,
}: ReviewScreenProps) {
  const [activeTab, setActiveTab] = useState<'courier' | 'store' | 'customer'>('courier');
  const [courierStars, setCourierStars] = useState(5);
  const [storeStars, setStoreStars] = useState(5);
  const [courierTags, setCourierTags] = useState<string[]>([
    '穩如泰山沒灑湯',
    '定位精準秒找到',
  ]);
  const [storeTags, setStoreTags] = useState<string[]>(['肉量誠意滿滿']);
  const [courierComment, setCourierComment] = useState('');
  const [storeComment, setStoreComment] = useState('');
  const [tipAmount, setTipAmount] = useState(20);
  const [submitted, setSubmitted] = useState(false);

  const toggleTag = (tag: string, list: string[], setter: (next: string[]) => void) => {
    setter(list.includes(tag) ? list.filter((t) => t !== tag) : [...list, tag]);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onSubmitReviewSuccess();
  };

  return (
    <div className="flex flex-col flex-1 pb-24 md:pb-10">
      {/* Contextual Header */}
      <header className="sticky top-0 md:top-16 z-30 bg-light-surface border-b border-light-outline-variant px-page-margin md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          aria-label="返回訂單追蹤"
          onClick={() => onNavigate('tracking')}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <h1 className="font-headline text-headline-md text-light-on-surface">
          送達銳評 · 三方互評
        </h1>
        <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface tabular-nums">
          {order.orderNumber}
        </span>
      </header>

      {submitted ? (
        <main className="flex-1 px-page-margin md:px-gutter-xl pt-section flex flex-col items-center justify-center text-center gap-gutter-lg max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-display-lg-mobile" aria-hidden="true">
              thumb_up
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile text-light-on-surface">
              三方互評已送出
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              感謝你的真實銳評，已贈送 10 點晨光會員點數！
              {tipAmount > 0 ? `（含打賞外送員 NT$${tipAmount}）` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 cursor-pointer"
          >
            回到首頁點餐
          </button>
        </main>
      ) : (
        <main className="flex-1 px-page-margin md:px-gutter-xl pt-gutter-lg flex flex-col gap-gutter-xl max-w-2xl md:mx-auto w-full">
          {/* Delivered Order Summary */}
          <section aria-label="訂單送達資訊">
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <div className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    task_alt
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-headline text-title-md text-light-on-surface">
                    餐點已準時送達
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    12:26 送達 · {order.itemsSummary}
                  </p>
                </div>
              </div>
              <span className="shrink-0 px-gutter-sm py-gutter-xs rounded-full bg-light-tertiary text-light-on-tertiary font-body text-label-sm">
                已完成
              </span>
            </div>
          </section>

          {/* 3-Way Mutual Review Switcher */}
          <section aria-label="三方互評切換">
            <div
              role="tablist"
              aria-label="互評對象"
              className="grid grid-cols-3 p-gutter-xs rounded-full bg-light-surface-container-high border border-light-outline-variant gap-gutter-xs"
            >
              {[
                { id: 'courier' as const, label: '銳評外送員' },
                { id: 'store' as const, label: '銳評店家' },
                { id: 'customer' as const, label: '顧客被評' },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-gutter-sm py-gutter-sm rounded-full font-body text-label-md transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Panel 1: Rate Courier */}
          {activeTab === 'courier' && (
            <section className="flex flex-col gap-gutter-lg">
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
                <div className="flex items-center gap-gutter-md">
                  <ResilientImage
                    src={COURIER_AVATAR_IMAGE}
                    alt="外送員小晨"
                    className="w-14 h-14 rounded-full object-cover border border-light-outline-variant shrink-0"
                    fallbackIcon="person"
                  />
                  <div>
                    <h2 className="font-headline text-title-lg text-light-on-surface">小晨</h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Gogoro MNT-8821 · 配送耗時 14 分鐘
                    </p>
                  </div>
                </div>

                {/* Star Rating */}
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg text-light-on-surface">
                    外送體驗評分
                  </span>
                  <div className="flex items-center gap-gutter-sm">
                    {[1, 2, 3, 4, 5].map((score) => {
                      const filled = score <= courierStars;
                      return (
                        <button
                          key={score}
                          type="button"
                          aria-label={`${score} 星`}
                          onClick={() => setCourierStars(score)}
                          className={`cursor-pointer ${
                            filled ? 'text-light-primary' : 'text-light-outline-variant'
                          }`}
                        >
                          <span
                            className={`material-symbols-outlined text-display-lg-mobile ${
                              filled ? 'material-symbols-filled' : ''
                            }`}
                          >
                            star
                          </span>
                        </button>
                      );
                    })}
                    <span className="font-mono text-mono-md text-light-primary tabular-nums ml-gutter-sm">
                      {courierStars}.0
                    </span>
                  </div>
                </div>

                {/* Candid Tags */}
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-body text-label-lg text-light-on-surface">
                    一句話標籤（可複選）
                  </span>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {COURIER_TAGS.map((tag) => {
                      const active = courierTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleTag(tag, courierTags, setCourierTags)}
                          className={`px-gutter-md py-gutter-xs rounded-full font-body text-label-md transition-colors cursor-pointer ${
                            active
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Candid Comment */}
                <textarea
                  rows={3}
                  value={courierComment}
                  onChange={(e) => setCourierComment(e.target.value)}
                  placeholder="對外送員的真實銳評（例如：湯完全沒漏出來，而且座標一次就找到門口！）"
                  className="w-full p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
                />

                {/* Tipping */}
                <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                  <span className="font-body text-label-lg text-light-on-surface">
                    加碼打賞外送員（100% 歸外送員）
                  </span>
                  <div className="grid grid-cols-3 gap-gutter-sm">
                    {TIP_OPTIONS.map((opt) => {
                      const active = tipAmount === opt.amount;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setTipAmount(opt.amount)}
                          className={`py-gutter-sm rounded-full transition-colors cursor-pointer ${
                            opt.amount > 0 ? 'font-mono text-mono-sm tabular-nums' : 'font-body text-label-md'
                          } ${
                            active
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Panel 2: Rate Store */}
          {activeTab === 'store' && (
            <section className="flex flex-col gap-gutter-lg">
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-12 h-12 rounded-full bg-brand-navy text-light-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      restaurant
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      晨光食肆 · {selectedStore.name}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      餐點品質、包裝與出餐速度
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg text-light-on-surface">
                    店家整體評分
                  </span>
                  <div className="flex items-center gap-gutter-sm">
                    {[1, 2, 3, 4, 5].map((score) => {
                      const filled = score <= storeStars;
                      return (
                        <button
                          key={score}
                          type="button"
                          aria-label={`${score} 星`}
                          onClick={() => setStoreStars(score)}
                          className={`cursor-pointer ${
                            filled ? 'text-light-primary' : 'text-light-outline-variant'
                          }`}
                        >
                          <span
                            className={`material-symbols-outlined text-display-lg-mobile ${
                              filled ? 'material-symbols-filled' : ''
                            }`}
                          >
                            star
                          </span>
                        </button>
                      );
                    })}
                    <span className="font-mono text-mono-md text-light-primary tabular-nums ml-gutter-sm">
                      {storeStars}.0
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-body text-label-lg text-light-on-surface">
                    餐點銳評標籤
                  </span>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {STORE_TAGS.map((tag) => {
                      const active = storeTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleTag(tag, storeTags, setStoreTags)}
                          className={`px-gutter-md py-gutter-xs rounded-full font-body text-label-md transition-colors cursor-pointer ${
                            active
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <textarea
                  rows={3}
                  value={storeComment}
                  onChange={(e) => setStoreComment(e.target.value)}
                  placeholder="寫下對餐點的真實銳評（例如：松阪豬脆口不油膩，但希望小菜可以再多一點）"
                  className="w-full p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
                />
              </div>
            </section>
          )}

          {/* Panel 3: Mutual Reviews on Customer */}
          {activeTab === 'customer' && (
            <section className="flex flex-col gap-gutter-md">
              <div className="rounded-lg bg-brand-navy text-light-on-primary p-gutter-lg flex items-center justify-between gap-gutter-md">
                <div>
                  <p className="font-body text-label-md text-light-inverse-on-surface">
                    你的顧客信用評分
                  </p>
                  <h2 className="font-headline text-headline-lg-mobile text-light-on-primary mt-gutter-xs">
                    5.0 ★ 模範顧客
                  </h2>
                </div>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-body text-label-sm">
                  雙向好評
                </span>
              </div>

              <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <ResilientImage
                    src={COURIER_AVATAR_IMAGE}
                    alt="外送員小晨"
                    className="w-9 h-9 rounded-full object-cover shrink-0"
                    fallbackIcon="person"
                  />
                  <div>
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      外送員 小晨 對你的銳評
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      剛剛評價 · 5.0 ★
                    </p>
                  </div>
                </div>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  「座標精準到門口，電話一響就立刻下樓取餐完全不拖時間，這種神仙顧客請再多來幾位！」
                </p>
                <div className="flex flex-wrap gap-gutter-xs">
                  {['取餐神速', '座標超準', '態度親切'].map((badge) => (
                    <span
                      key={badge}
                      className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-primary font-body text-label-sm"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </article>

              <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <div className="w-9 h-9 rounded-full bg-brand-navy text-light-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      restaurant
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      晨光食肆 對你的回饋
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      剛剛評價 · 5.0 ★
                    </p>
                  </div>
                </div>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  「客製化備註清楚不囉嗦，還主動響應不拿免洗餐具，感謝對小店的環保支持！」
                </p>
                <div className="flex flex-wrap gap-gutter-xs">
                  {['環保友善', '優質熟客'].map((badge) => (
                    <span
                      key={badge}
                      className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-tertiary font-body text-label-sm"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </article>
            </section>
          )}

          {/* Desktop Submit CTA */}
          <button
            type="button"
            onClick={handleSubmit}
            className="hidden md:inline-flex w-full items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
          >
            <span className="font-body text-label-lg">送出三方評價 · 領 10 點回饋</span>
          </button>
        </main>
      )}

      {/* Mobile Sticky Bottom Submit Bar */}
      {!submitted && (
        <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin py-gutter-md">
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
          >
            <span className="font-body text-label-lg">送出三方評價 · 領 10 點回饋</span>
          </button>
        </div>
      )}
    </div>
  );
}
