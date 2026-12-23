import { useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import { CustomizeSheet } from './components/CustomizeSheet';
import {

  INITIAL_CHAT_MESSAGES,
  INITIAL_ORDER,
  STORE_BRANCHES,
} from './data/menuData';
import { CartScreen } from './screens/CartScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LoginScreen } from './screens/LoginScreen';
import { MenuScreen } from './screens/MenuScreen';
import { ReviewScreen } from './screens/ReviewScreen';
import { TrackingScreen } from './screens/TrackingScreen';
import {
  CartItem,
  ChatMessage,
  FulfillmentMode,
  MemberState,
  MenuItem,
  OrderRecord,
  PaymentMethod,
  ScreenId,
  StoreBranch,
} from './types';

interface PersistedState {
  storeId: string;
  fulfillmentMode: FulfillmentMode;
  cartItems: CartItem[];
  order: OrderRecord;
  chatMessages: ChatMessage[];
  member: MemberState;
}

function loadInitialState(): PersistedState {
  return {
    storeId: STORE_BRANCHES[0].id,
    fulfillmentMode: 'pickup',
    cartItems: [],
    order: INITIAL_ORDER,
    chatMessages: INITIAL_CHAT_MESSAGES,
    member: {
      isLoggedIn: false,
      account: '體驗會員',
      displayName: '晨光會員',
      points: 120,
    },
  };
}

export default function App() {
  const initial = useRef<PersistedState | null>(null);
  if (!initial.current) {
    initial.current = loadInitialState();
  }

  const [currentScreen, setCurrentScreen] = useState<ScreenId>('home');
  const [storeId, setStoreId] = useState<string>(initial.current.storeId);
  const [fulfillmentMode, setFulfillmentMode] = useState<FulfillmentMode>(
    initial.current.fulfillmentMode,
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(initial.current.cartItems);
  const [order, setOrder] = useState<OrderRecord>(initial.current.order);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initial.current.chatMessages);
  const [member, setMember] = useState<MemberState>(initial.current.member);

  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const selectedStore: StoreBranch =
    STORE_BRANCHES.find((b) => b.id === storeId) || STORE_BRANCHES[0];

  const cartCount = cartItems.reduce((sum, it) => sum + it.qty, 0);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  };

  const navigate = (screen: ScreenId) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const addItemToCart = (
    item: MenuItem,
    unitPrice: number,
    qty: number,
    optionsSummary: string,
  ) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (p) => p.menuItemId === item.id && p.optionsSummary === optionsSummary,
      );
      if (existingIdx >= 0) {
        return prev.map((p, idx) =>
          idx === existingIdx ? { ...p, qty: p.qty + qty } : p,
        );
      }
      return [
        ...prev,
        {
          uid: `${item.id}-${Date.now()}`,
          menuItemId: item.id,
          name: item.name,
          category: item.category,
          unitPrice,
          qty,
          imageUrl: item.imageUrl,
          optionsSummary,
        },
      ];
    });
    showToast(`已加入 ${item.name}（NT$${unitPrice}）`);
  };

  const handleQuickAdd = (item: MenuItem) => {
    const defaultOption =
      item.category === 'drink'
        ? '微冰 · 無糖'
        : item.category === 'side'
          ? '原味不辣'
          : '標準飯量';
    addItemToCart(item, item.price, 1, defaultOption);
  };

  const handleUpdateCartQty = (uid: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((it) => (it.uid === uid ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0),
    );
  };

  const handleRemoveCartItem = (uid: string) => {
    setCartItems((prev) => prev.filter((it) => it.uid !== uid));
  };

  const handlePlaceOrder = (payload: {
    paymentMethod: PaymentMethod;
    noUtensils: boolean;
    kitchenNote: string;
    totalAmount: number;
  }): OrderRecord => {
    const nextNum = Math.floor(43 + Math.random() * 50);
    const firstItemName = cartItems[0]?.name || '招牌定食';
    const summary =
      cartCount > 1 ? `${firstItemName}等 ${cartCount} 項` : firstItemName;
    const newOrder: OrderRecord = {
      orderNumber: `#A0${nextNum}`,
      status: 'delivering',
      placedAt: '剛剛',
      etaText: fulfillmentMode === 'pickup' ? '預計 15 分鐘後可取餐' : '預計 8 分鐘內送達',
      etaClock: new Date(Date.now() + (fulfillmentMode === 'pickup' ? 15 : 8)*60000).toTimeString().slice(0,5),
      distanceMeters: 420,
      fulfillmentMode,
      storeName: selectedStore.name,
      deliveryAddress: '校園教學大樓一樓（示範）',
      itemsSummary: summary,
      totalAmount: payload.totalAmount,
      paymentMethod: payload.paymentMethod,
      noUtensils: payload.noUtensils,
      kitchenNote: payload.kitchenNote,
    };
    window.scrollTo(0,0);
    setOrder(newOrder);
    setCartItems([]);
    setChatMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'courier',
        text: '外送員：已接單前往餐廳取餐，將盡快為您送達！',
        time: '剛剛',
      },
    ]);
    return newOrder;
  };

  const handleSendCourierMessage = (msg: { sender: 'user' | 'system'; text: string }) => {
    setChatMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: msg.sender,
        text: msg.text,
        time: '剛剛',
      },
    ]);
  };

  const handleLoginSuccess = (account: string, provider?: string) => {
    setMember((prev) => ({
      ...prev,
      isLoggedIn: true,
      account,
      displayName: provider ? `${provider} 會員` : account,
      provider,
    }));
  };

  const handleLogout = () => {
    setMember((prev) => ({
      ...prev,
      isLoggedIn: false,
    }));
  };

  const handleReviewSuccess = () => {
    setMember((prev) => ({
      ...prev,
      points: prev.points + 10,
    }));
    showToast('已獲得 10 點晨光會員點數');
  };

  const showMobileBottomNav = currentScreen === 'home' || currentScreen === 'menu';

  return (
    <AppShell
      currentScreen={currentScreen}
      cartCount={cartCount}
      member={member}
      showMobileBottomNav={showMobileBottomNav}
      toastMessage={toastMessage}
      onNavigate={navigate}
    >
      {currentScreen === 'home' && (
        <HomeScreen
          selectedStore={selectedStore}
          fulfillmentMode={fulfillmentMode}
          member={member}
          onSelectStore={(branch) => {
            setStoreId(branch.id);
            showToast(`已切換門市：${branch.name}`);
          }}
          onChangeMode={setFulfillmentMode}
          onQuickAdd={handleQuickAdd}
          onOpenCustomize={setCustomizingItem}
          onNavigate={navigate}
        />
      )}

      {currentScreen === 'menu' && (
        <MenuScreen
          selectedStore={selectedStore}
          fulfillmentMode={fulfillmentMode}
          onToggleMode={() =>
            setFulfillmentMode((m) => (m === 'pickup' ? 'delivery' : 'pickup'))
          }
          onOpenCustomize={setCustomizingItem}
        />
      )}

      {currentScreen === 'cart' && (
        <CartScreen
          cartItems={cartItems}
          selectedStore={selectedStore}
          fulfillmentMode={fulfillmentMode}
          onUpdateQty={handleUpdateCartQty}
          onRemoveItem={handleRemoveCartItem}
          onPlaceOrder={handlePlaceOrder}
          onNavigate={navigate}
        />
      )}

      {currentScreen === 'tracking' && (
        <TrackingScreen
          order={order}
          selectedStore={selectedStore}
          chatMessages={chatMessages}
          onSendMessage={handleSendCourierMessage}
          onMarkDelivered={() => {
            setOrder((prev) => ({ ...prev, status: 'delivered' }));
            showToast('餐點已確認送達！歡迎給予三方互評');
          }}
          onNavigate={navigate}
        />
      )}

      {currentScreen === 'review' && (
        <ReviewScreen
          order={order}
          selectedStore={selectedStore}
          onSubmitReviewSuccess={handleReviewSuccess}
          onNavigate={navigate}
        />
      )}

      {currentScreen === 'login' && (
        <LoginScreen
          member={member}
          onLoginSuccess={handleLoginSuccess}
          onLogout={handleLogout}
          onNavigate={navigate}
        />
      )}

      <CustomizeSheet
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onAddToCart={(item, unitPrice, qty, optionsSummary) => {
          addItemToCart(item, unitPrice, qty, optionsSummary);
          setCustomizingItem(null);
        }}
      />
    </AppShell>
  );
}
