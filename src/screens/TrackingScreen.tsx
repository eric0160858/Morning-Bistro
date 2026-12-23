import React, { useRef, useState } from 'react';
import { COURIER_AVATAR_IMAGE, DELIVERY_MAP_IMAGE } from '../data/menuData';
import { ChatMessage, OrderRecord, ScreenId, StoreBranch } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface TrackingScreenProps {
  order: OrderRecord;
  selectedStore: StoreBranch;
  chatMessages: ChatMessage[];
  onSendMessage: (msg: { sender: 'user' | 'system'; text: string }) => void;
  onMarkDelivered: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export function TrackingScreen({
  order,
  selectedStore,
  chatMessages,
  onSendMessage,
  onMarkDelivered,
  onNavigate,
}: TrackingScreenProps) {
  const [copied, setCopied] = useState(false);
  const [inputText, setInputText] = useState('');
  const chatInputRef = useRef<HTMLInputElement>(null);

  const handleCopyCoords = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(selectedStore.gpsLabel).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleCallCourier = () => {
    onSendMessage({
      sender: 'system',
      text: '模擬聯繫，未模擬通話。',
    });
  };

  const handleQuickMsg = (text: string) => {
    onSendMessage({
      sender: 'user',
      text: `我：${text}`,
    });
  };

  const handleSubmitChat = (e: React.FormEvent) => {
    e.preventDefault();
    const val = inputText.trim();
    if (!val) return;
    handleQuickMsg(val);
    setInputText('');
  };

  const isDelivered = order.status === 'delivered';

  if(order.fulfillmentMode === 'pickup') return <main className="w-full max-w-md mx-auto px-6 py-10">
    <button className="text-light-primary cursor-pointer" onClick={()=>onNavigate('home')}>← 回到首頁</button>
    <div className="mt-8 rounded-3xl bg-white p-7 shadow-sm text-center">
      <p>{order.storeName} · 自取體驗</p><h1 className="my-5 text-5xl font-bold text-light-primary">{order.orderNumber}</h1>
      <p className="text-xl font-bold mb-3">{isDelivered?'已完成模擬取餐':'模擬取餐時間 '+order.etaClock}</p>
      <p>{order.itemsSummary} · NT${order.totalAmount}</p>
      <button className="w-full mt-8 py-4 rounded-full bg-light-primary text-white font-bold cursor-pointer" onClick={()=>{if(!isDelivered) onMarkDelivered();else onNavigate('menu')}}>{isDelivered?'再點一份':'模擬完成取餐'}</button>
    </div></main>
  return (
    <div className="flex flex-col flex-1 pb-10">
      {/* Contextual Header */}
      <header className="sticky top-0 md:top-16 z-30 bg-light-surface border-b border-light-outline-variant px-page-margin md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          aria-label="返回首頁"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <h1 className="font-headline text-headline-md text-light-on-surface">模擬訂單追蹤</h1>
        <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface tabular-nums">
          {order.orderNumber}
        </span>
      </header>

      <main className="flex-1 px-page-margin md:px-gutter-xl pt-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Live Map + Delivery Status */}
        <div className="md:col-span-7 flex flex-col gap-gutter-xl">
          {/* Live Map & Precise Coordinates */}
          <section aria-label="即時地圖與精準座標" className="flex flex-col gap-gutter-sm">
            <div className="relative rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ResilientImage
                src={DELIVERY_MAP_IMAGE}
                alt="台北大安區外送路線地圖"
                className="w-full h-56 md:h-72 object-cover"
                fallbackIcon="map"
              />

              {/* Route & Pins Overlay */}
              <svg
                viewBox="0 0 360 220"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M 65 160 Q 145 140 190 95 T 295 65"
                  fill="none"
                  stroke="#A14000"
                  strokeWidth="4"
                  strokeDasharray="7 5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Restaurant Pin */}
              <div className="absolute bottom-14 left-12 flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-brand-navy text-light-on-primary flex items-center justify-center shadow-md border-2 border-light-surface-container-lowest">
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    storefront
                  </span>
                </div>
              </div>

              {/* Courier Scooter Pin */}
              <div
                className={`absolute flex flex-col items-center transition-all duration-300 ${
                  isDelivered ? 'top-8 right-16' : 'top-20 left-44'
                }`}
              >
                <div className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-body text-label-sm shadow-md mb-gutter-xs whitespace-nowrap">
                  {isDelivered ? '已送達目的地' : `距您 ${order.distanceMeters}m`}
                </div>
                <div className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shadow-md border-2 border-light-surface-container-lowest">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    two_wheeler
                  </span>
                </div>
              </div>

              {/* Destination Pin */}
              <div className="absolute top-10 right-12 flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-light-tertiary text-light-on-tertiary flex items-center justify-center shadow-md border-2 border-light-surface-container-lowest">
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    location_on
                  </span>
                </div>
              </div>

              {/* Precise GPS Coordinate Bar */}
              <div className="absolute bottom-3 left-3 right-3 rounded-md bg-brand-navy text-light-on-primary px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-xs min-w-0">
                  <span
                    className="material-symbols-outlined text-body-lg text-brand-terracotta shrink-0"
                    aria-hidden="true"
                  >
                    my_location
                  </span>
                  <span className="font-mono text-mono-sm tabular-nums truncate">
                    {selectedStore.gpsLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCoords}
                  className="shrink-0 px-gutter-sm py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-body text-label-sm hover:opacity-90 cursor-pointer"
                >
                  {copied ? '已複製' : '複製座標'}
                </button>
              </div>
            </div>
          </section>

          {/* Delivery Status & ETA */}
          <section
            aria-label="外送進度"
            className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <div>
                <p className="font-body text-label-md text-light-primary">
                  {isDelivered ? '餐點已準時送達' : '外送員配送中'}
                </p>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {isDelivered ? '歡迎享用美食 · 立即三方互評' : order.etaText}
                </h2>
              </div>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary font-mono text-mono-md tabular-nums">
                {order.etaClock}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <div className="h-1.5 rounded-full bg-light-primary" />
                <span className="font-body text-label-sm text-light-on-surface">已出餐</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <div className="h-1.5 rounded-full bg-light-primary" />
                <span className="font-body text-label-sm text-light-primary">配送途中</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <div
                  className={`h-1.5 rounded-full ${
                    isDelivered ? 'bg-light-primary' : 'bg-light-surface-container-high'
                  }`}
                />
                <span
                  className={`font-body text-label-sm ${
                    isDelivered ? 'text-light-primary' : 'text-light-on-surface-variant'
                  }`}
                >
                  {isDelivered ? '已送達' : '即將送達'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
              {!isDelivered && (
                <button
                  type="button"
                  onClick={onMarkDelivered}
                  className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-label-md text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  確認已收到餐點
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('review')}
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-body text-label-md hover:opacity-90 cursor-pointer ml-auto"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  rate_review
                </span>
                <span>前往三方互評</span>
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Courier Contact Card + Precise Address */}
        <div className="md:col-span-5 flex flex-col gap-gutter-xl">
          {/* Courier Contact Card */}
          <section
            aria-label="外送員聯繫"
            className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md min-w-0">
                <ResilientImage
                  src={COURIER_AVATAR_IMAGE}
                  alt="外送員小晨"
                  className="w-14 h-14 rounded-full object-cover border border-light-outline-variant shrink-0"
                  fallbackIcon="person"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-gutter-xs">
                    <h2 className="font-headline text-title-md text-light-on-surface">小晨</h2>
                    <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-on-surface font-mono text-mono-sm tabular-nums">
                      4.9 ★
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                    Gogoro 電動機車 · 車牌 MNT-8821
                  </p>
                </div>
              </div>
            </div>

            {/* Call & Message Actions */}
            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={handleCallCourier}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-high border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-highest transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                  call
                </span>
                <span className="font-body text-label-md">模擬通話</span>
              </button>
              <button
                type="button"
                onClick={() => chatInputRef.current?.focus()}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:opacity-90 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span className="font-body text-label-md">傳送訊息</span>
              </button>
            </div>

            {/* Quick Courier Message Box */}
            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex flex-wrap gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => handleQuickMsg('請放一樓警衛室即可，謝謝')}
                  className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-label-sm text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  請放警衛室
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickMsg('到一樓門口請再撥電話給我')}
                  className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-label-sm text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  到門口再聯絡我
                </button>
              </div>

              <div className="rounded-md bg-light-surface-container-low p-gutter-sm flex flex-col gap-gutter-xs max-h-40 overflow-y-auto">
                {chatMessages.map((msg) => (
                  <p
                    key={msg.id}
                    className={`font-body text-body-sm ${
                      msg.sender === 'system'
                        ? 'text-light-primary'
                        : msg.sender === 'user'
                          ? 'text-light-on-surface'
                          : 'text-light-on-surface-variant'
                    }`}
                  >
                    {msg.text}
                  </p>
                ))}
              </div>

              <form onSubmit={handleSubmitChat} className="flex items-center gap-gutter-sm">
                <input
                  ref={chatInputRef}
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="模擬訊息，請勿填寫個資"
                  className="flex-1 px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="送出訊息"
                  className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 hover:opacity-90 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                </button>
              </form>
            </div>
          </section>

          {/* Precise Address & Pin Calibration */}
          <section
            aria-label="精準定位資訊"
            className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-headline text-title-md text-light-on-surface">
                送達地址與定位精準度
              </span>
              <span className="px-gutter-sm py-0.5 rounded-full bg-light-tertiary text-light-on-tertiary font-body text-label-sm shrink-0">
                誤差 &lt; 5 公尺
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface">{order.deliveryAddress}</p>
            <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              WGS84：{selectedStore.wgs84} · {selectedStore.landmark}
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
