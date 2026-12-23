import { useEffect, useState } from 'react';
import { MenuItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface CustomizeSheetProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, unitPrice: number, qty: number, optionsSummary: string) => void;
}

const RICE_OPTIONS = [
  { label: '標準飯量', extra: 0 },
  { label: '加量越光米 +NT$15', extra: 15 },
  { label: '減半少飯', extra: 0 },
];

const MEAL_ADDONS = [
  { id: 'egg', label: '半熟溫泉蛋', price: 30 },
  { id: 'veg', label: '胡麻龍鬚菜', price: 45 },
];

const SIDE_OPTIONS = ['原味不辣', '微辣七味粉', '沾醬另附'];

const ICE_OPTIONS = ['正常冰', '少冰', '微冰', '去冰', '熱飲'];
const SUGAR_OPTIONS = ['無糖', '微糖', '半糖', '正常甜'];
const DRINK_ADDONS = [
  { id: 'boba', label: '黑糖珍珠', price: 15 },
  { id: 'foam', label: '濃厚海鹽奶蓋', price: 25 },
  { id: 'oat', label: '替換燕麥奶', price: 20 },
];

export function CustomizeSheet({ item, onClose, onAddToCart }: CustomizeSheetProps) {
  const [riceIdx, setRiceIdx] = useState(0);
  const [mealAddons, setMealAddons] = useState<string[]>([]);
  const [sideOption, setSideOption] = useState(SIDE_OPTIONS[0]);
  const [iceOption, setIceOption] = useState(ICE_OPTIONS[0]);
  const [sugarOption, setSugarOption] = useState(SUGAR_OPTIONS[0]);
  const [drinkAddons, setDrinkAddons] = useState<string[]>([]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (item) {
      setRiceIdx(0);
      setMealAddons([]);
      setSideOption(SIDE_OPTIONS[0]);
      setIceOption(ICE_OPTIONS[0]);
      setSugarOption(SUGAR_OPTIONS[0]);
      setDrinkAddons([]);
      setQty(1);
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const isMeal = item.category === 'bento' || item.category === 'donburi';
  const isSide = item.category === 'side';
  const isDrink = item.category === 'drink';

  let extraPrice = 0;
  if (isMeal) {
    extraPrice += RICE_OPTIONS[riceIdx].extra;
    MEAL_ADDONS.forEach((a) => {
      if (mealAddons.includes(a.id)) extraPrice += a.price;
    });
  } else if (isDrink) {
    DRINK_ADDONS.forEach((a) => {
      if (drinkAddons.includes(a.id)) extraPrice += a.price;
    });
  }

  const unitPrice = item.price + extraPrice;
  const totalPrice = unitPrice * qty;

  const toggleAddon = (id: string, list: string[], setter: (next: string[]) => void) => {
    setter(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const handleConfirm = () => {
    const parts: string[] = [];
    if (isMeal) {
      parts.push(RICE_OPTIONS[riceIdx].label.replace(' +NT$15', ''));
      MEAL_ADDONS.forEach((a) => {
        if (mealAddons.includes(a.id)) parts.push(`加點${a.label}`);
      });
    } else if (isSide) {
      parts.push(sideOption);
    } else if (isDrink) {
      parts.push(iceOption, sugarOption);
      DRINK_ADDONS.forEach((a) => {
        if (drinkAddons.includes(a.id)) parts.push(a.label);
      });
    }
    onAddToCart(item, unitPrice, qty, parts.join(' · '));
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-brand-navy/50 backdrop-blur-[2px] flex items-end md:items-center justify-center p-0 md:p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md md:max-w-lg bg-light-surface rounded-t-xl md:rounded-xl border-t md:border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-lg max-h-[88vh] overflow-y-auto shadow-xl">
        <div className="w-10 h-1 rounded-full bg-light-outline-variant mx-auto md:hidden shrink-0" />

        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md min-w-0">
            <ResilientImage
              src={item.imageUrl}
              alt={item.name}
              className="w-16 h-16 rounded-md object-cover shrink-0"
            />
            <div className="min-w-0">
              <h2 id="sheet-title" className="font-headline text-headline-md text-light-on-surface">
                {item.name}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                {item.fullDesc}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="關閉視窗"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-light-surface-container-high text-light-on-surface flex items-center justify-center shrink-0 hover:bg-light-surface-container-highest transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {isMeal && (
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-label-lg text-light-on-surface">飯量選擇（必選）</span>
              <div className="flex flex-wrap gap-gutter-sm">
                {RICE_OPTIONS.map((opt, idx) => {
                  const selected = riceIdx === idx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setRiceIdx(idx)}
                      className={`px-gutter-lg py-gutter-sm rounded-full font-body text-label-md transition-colors cursor-pointer ${
                        selected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-label-lg text-light-on-surface">精選加點（可複選）</span>
              {MEAL_ADDONS.map((addon) => {
                const checked = mealAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex items-center justify-between p-gutter-md rounded-md border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-light-surface-container-low border-light-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className="flex items-center gap-gutter-sm">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id, mealAddons, setMealAddons)}
                        className="rounded border-light-outline text-light-primary focus:ring-0"
                      />
                      <span className="font-body text-body-md text-light-on-surface">
                        {addon.label}
                      </span>
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      +NT${addon.price}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {isSide && (
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-body text-label-lg text-light-on-surface">調味與辣度（必選）</span>
            <div className="flex flex-wrap gap-gutter-sm">
              {SIDE_OPTIONS.map((opt) => {
                const selected = sideOption === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSideOption(opt)}
                    className={`px-gutter-lg py-gutter-sm rounded-full font-body text-label-md transition-colors cursor-pointer ${
                      selected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {isDrink && (
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-label-lg text-light-on-surface">冰塊選擇（必選）</span>
              <div className="flex flex-wrap gap-gutter-sm">
                {ICE_OPTIONS.map((opt) => {
                  const selected = iceOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setIceOption(opt)}
                      className={`px-gutter-lg py-gutter-sm rounded-full font-body text-label-md transition-colors cursor-pointer ${
                        selected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-label-lg text-light-on-surface">甜度選擇（必選）</span>
              <div className="flex flex-wrap gap-gutter-sm">
                {SUGAR_OPTIONS.map((opt) => {
                  const selected = sugarOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSugarOption(opt)}
                      className={`px-gutter-lg py-gutter-sm rounded-full font-body text-label-md transition-colors cursor-pointer ${
                        selected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-label-lg text-light-on-surface">飲品加料（可複選）</span>
              {DRINK_ADDONS.map((addon) => {
                const checked = drinkAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex items-center justify-between p-gutter-md rounded-md border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-light-surface-container-low border-light-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className="flex items-center gap-gutter-sm">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id, drinkAddons, setDrinkAddons)}
                        className="rounded border-light-outline text-light-primary focus:ring-0"
                      />
                      <span className="font-body text-body-md text-light-on-surface">
                        {addon.label}
                      </span>
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      +NT${addon.price}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
          <div
            role="group"
            aria-label="餐點數量"
            className="inline-flex items-center gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-full p-gutter-xs"
          >
            <button
              type="button"
              aria-label="減少數量"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                remove
              </span>
            </button>
            <span className="w-6 text-center font-mono text-mono-md text-light-on-surface tabular-nums">
              {qty}
            </span>
            <button
              type="button"
              aria-label="增加數量"
              onClick={() => setQty((q) => q + 1)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary hover:opacity-90 cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                add
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
          >
            <span className="font-body text-label-lg tabular-nums">
              加入購物車 · NT${totalPrice}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
