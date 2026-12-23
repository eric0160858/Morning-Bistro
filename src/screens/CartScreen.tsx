import { useState } from 'react';
import { CartItem, FulfillmentMode, OrderRecord, PaymentMethod, ScreenId, StoreBranch } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface CartScreenProps {
  cartItems: CartItem[];
  selectedStore: StoreBranch;
  fulfillmentMode: FulfillmentMode;
  onUpdateQty: (uid: string, delta: number) => void;
  onRemoveItem: (uid: string) => void;
  onPlaceOrder: (payload: {
    paymentMethod: PaymentMethod;
    noUtensils: boolean;
    kitchenNote: string;
    totalAmount: number;
  }) => OrderRecord;
  onNavigate: (screen: ScreenId) => void;
}

const PAYMENT_OPTIONS: { method: PaymentMethod; icon: string }[] = [
  { method: 'LINE Pay', icon: 'qr_code_2' },
  { method: 'Apple Pay', icon: 'contactless' },
  { method: '信用卡', icon: 'credit_card' },
];

export function CartScreen({
  cartItems,
  selectedStore,
  fulfillmentMode,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onNavigate,
}: CartScreenProps) {
  const [noUtensils, setNoUtensils] = useState(true);
  const [kitchenNote, setKitchenNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('LINE Pay');
  const [placedOrder, setPlacedOrder] = useState<OrderRecord | null>(null);

  const totalCount = cartItems.reduce((sum, it) => sum + it.qty, 0);
  const subtotal = cartItems.reduce((sum, it) => sum + it.unitPrice * it.qty, 0);
  const pickupDiscount = fulfillmentMode === 'pickup' && totalCount > 0 ? 15 : 0;
  const deliveryFee = fulfillmentMode === 'delivery' && totalCount > 0 ? 30 : 0;
  const total = Math.max(0, subtotal - pickupDiscount + deliveryFee);

  const handleCheckout = () => {
    if (totalCount === 0) return;
    const record = onPlaceOrder({
      paymentMethod,
      noUtensils,
      kitchenNote,
      totalAmount: total,
    });
    setPlacedOrder(record);
  };

  return (
    <div className="flex flex-col flex-1 pb-24 md:pb-10">
      {/* Contextual Header */}
      <header className="sticky top-0 md:top-16 z-30 bg-light-surface border-b border-light-outline-variant px-page-margin md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          aria-label="返回菜單"
          onClick={() => onNavigate('menu')}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <h1 className="font-headline text-headline-md text-light-on-surface">確認訂單</h1>
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="font-body text-label-md text-light-primary hover:underline cursor-pointer"
        >
          繼續加點
        </button>
      </header>

      {placedOrder ? (
        <main className="flex-1 px-page-margin md:px-gutter-xl pt-section flex flex-col items-center justify-center text-center gap-gutter-lg max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-display-lg-mobile" aria-hidden="true">
              check
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile text-light-on-surface">
              模擬點餐完成
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {placedOrder.fulfillmentMode === 'pickup'
                ? `取餐編號 ${placedOrder.orderNumber} · 自取體驗，不會實際出餐`
                : `訂單編號 ${placedOrder.orderNumber} · 外送體驗，不會實際配送`}
            </p>
          </div>
          <p className="font-semibold">{placedOrder.storeName} · {placedOrder.itemsSummary} · NT${placedOrder.totalAmount}</p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('tracking')}
              className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 cursor-pointer"
            >
              查看模擬進度
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-lg hover:bg-light-surface-container cursor-pointer"
            >
              回到首頁
            </button>
          </div>
        </main>
      ) : (
        <main className="flex-1 px-page-margin md:px-gutter-xl pt-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Store Info + Cart Items + Utensils */}
          <div className="md:col-span-7 flex flex-col gap-gutter-xl">
            {/* Pickup / Store Info Card */}
            <section aria-label="取餐資訊">
              <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded-full bg-brand-navy text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {fulfillmentMode === 'pickup' ? 'storefront' : 'two_wheeler'}
                  </span>
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-headline text-title-md text-light-on-surface">
                      {fulfillmentMode === 'pickup' ? '外帶自取' : '外送到府'} · {selectedStore.name}
                    </span>
                    <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-tertiary text-light-on-tertiary font-mono text-mono-sm tabular-nums shrink-0">
                      {fulfillmentMode === 'pickup' ? '15–20 分鐘' : '30–40 分鐘'}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {fulfillmentMode === 'pickup'
                      ? selectedStore.address
                      : '送達：校園教學大樓一樓（示範）'}
                  </p>
                </div>
              </div>
            </section>

            {/* Order Items */}
            <section aria-label="餐點明細" className="flex flex-col gap-gutter-md">
              <div className="flex items-baseline justify-between">
                <h2 className="font-headline text-headline-md text-light-on-surface">餐點明細</h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  共 {totalCount} 項
                </span>
              </div>

              {cartItems.length > 0 ? (
                <div className="flex flex-col gap-gutter-md">
                  {cartItems.map((item) => (
                    <article
                      key={item.uid}
                      className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md"
                    >
                      <ResilientImage
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-16 h-16 rounded-md object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                        <div className="flex items-start justify-between gap-gutter-sm">
                          <h3 className="font-headline text-title-md text-light-on-surface">
                            {item.name}
                          </h3>
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                            NT${item.unitPrice * item.qty}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {item.optionsSummary}
                        </p>
                        <div className="flex items-center justify-between mt-gutter-xs">
                          <button
                            type="button"
                            aria-label={`刪除${item.name}`}
                            onClick={() => onRemoveItem(item.uid)}
                            className="inline-flex items-center gap-gutter-xs font-body text-label-sm text-light-error hover:underline cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              delete
                            </span>
                            <span>刪除</span>
                          </button>

                          <div
                            role="group"
                            aria-label={`${item.name}數量`}
                            className="inline-flex items-center gap-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-full p-gutter-xs"
                          >
                            <button
                              type="button"
                              aria-label="減少數量"
                              onClick={() => onUpdateQty(item.uid, -1)}
                              className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                                remove
                              </span>
                            </button>
                            <span className="w-5 text-center font-mono text-mono-sm text-light-on-surface tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              aria-label="增加數量"
                              onClick={() => onUpdateQty(item.uid, 1)}
                              className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-primary text-light-on-primary hover:opacity-90 cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                                add
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-headline-lg-mobile text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    shopping_bag
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    購物車目前沒有餐點
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="font-body text-label-md text-light-primary hover:underline cursor-pointer"
                  >
                    前往菜單挑選餐點
                  </button>
                </div>
              )}
            </section>

            {/* Utensils & Note */}
            <section aria-label="餐具與備註" className="flex flex-col gap-gutter-md">
              <label className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md cursor-pointer">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                    eco
                  </span>
                  <div>
                    <span className="font-body text-label-lg text-light-on-surface block">
                      響應環保，不需要免洗餐具
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      減少一次性筷匙與提袋
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={noUtensils}
                  onChange={(e) => setNoUtensils(e.target.checked)}
                  className="rounded border-light-outline text-light-primary focus:ring-0"
                />
              </label>

              <input
                type="text"
                value={kitchenNote}
                onChange={(e) => setKitchenNote(e.target.value)}
                placeholder="給廚房的備註（例如：不要蔥花、醬汁分開）"
                className="w-full px-gutter-lg py-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
              />
            </section>
          </div>

          {/* Right Column: Payment Method + Price Breakdown + Desktop CTA */}
          <div className="md:col-span-5 flex flex-col gap-gutter-xl md:sticky md:top-36">
            {/* Payment Method */}
            <section aria-label="付款方式" className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">付款方式（不扣款）</h2>
              <div className="grid grid-cols-3 gap-gutter-sm">
                {PAYMENT_OPTIONS.map((opt) => {
                  const selected = paymentMethod === opt.method;
                  return (
                    <button
                      key={opt.method}
                      type="button"
                      onClick={() => setPaymentMethod(opt.method)}
                      className={`p-gutter-md rounded-lg flex flex-col items-center gap-gutter-xs transition-colors cursor-pointer ${
                        selected
                          ? 'bg-light-surface-container-low border-2 border-light-primary'
                          : 'bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-title-lg ${
                          selected ? 'text-light-primary' : 'text-light-on-surface-variant'
                        }`}
                        aria-hidden="true"
                      >
                        {opt.icon}
                      </span>
                      <span className="font-body text-label-md text-light-on-surface">
                        {opt.method}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Price Breakdown */}
            <section
              aria-label="金額明細"
              className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  餐點小計
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  NT${subtotal}
                </span>
              </div>

              {fulfillmentMode === 'pickup' ? (
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-tertiary">
                    外帶自取優惠
                  </span>
                  <span className="font-mono text-mono-md text-light-tertiary tabular-nums">
                    -NT${pickupDiscount}
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    外送服務費
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    +NT${deliveryFee}
                  </span>
                </div>
              )}

              <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-headline text-title-md text-light-on-surface">
                  應付總金額
                </span>
                <span className="font-mono text-headline-md text-light-primary tabular-nums">
                  NT${total}
                </span>
              </div>
            </section>

            {/* Desktop Checkout Button */}
            <button
              type="button"
              disabled={totalCount === 0}
              onClick={handleCheckout}
              className="hidden md:inline-flex w-full items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-40 cursor-pointer"
            >
              <span className="font-body text-label-lg tabular-nums">
                {totalCount > 0 ? `模擬結帳 · NT$${total}` : '購物車已清空'}
              </span>
            </button>
          </div>
        </main>
      )}

      {/* Mobile Sticky Bottom Checkout CTA */}
      {!placedOrder && (
        <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin py-gutter-md">
          <button
            type="button"
            disabled={totalCount === 0}
            onClick={handleCheckout}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-40 cursor-pointer"
          >
            <span className="font-body text-label-lg tabular-nums">
              {totalCount > 0 ? `模擬結帳 · NT$${total}` : '購物車已清空'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
