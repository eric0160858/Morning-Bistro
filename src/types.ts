export type ScreenId = 'home' | 'menu' | 'cart' | 'tracking' | 'review' | 'login';

export type FulfillmentMode = 'pickup' | 'delivery';

export type MenuCategory = 'bento' | 'donburi' | 'side' | 'drink';

export type PaymentMethod = 'LINE Pay' | 'Apple Pay' | '信用卡';

export interface StoreBranch {
  id: string;
  name: string;
  address: string;
  hours: string;
  pickupEta: string;
  deliveryEta: string;
  gpsLabel: string;
  wgs84: string;
  landmark: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  shortDesc: string;
  fullDesc: string;
  imageUrl: string;
  badge?: string;
  badgeVariant?: 'primary' | 'tertiary' | 'secondary';
  isFeaturedSlide?: boolean;
  isChefSignature?: boolean;
  isPopularPairing?: boolean;
}

export interface CartItem {
  uid: string;
  menuItemId: string;
  name: string;
  category: MenuCategory;
  unitPrice: number;
  qty: number;
  imageUrl: string;
  optionsSummary: string;
}

export interface ChatMessage {
  id: string;
  sender: 'courier' | 'user' | 'system';
  text: string;
  time: string;
}

export interface OrderRecord {
  orderNumber: string;
  status: 'preparing' | 'delivering' | 'delivered';
  placedAt: string;
  etaText: string;
  etaClock: string;
  distanceMeters: number;
  fulfillmentMode: FulfillmentMode;
  storeName: string;
  deliveryAddress: string;
  itemsSummary: string;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  noUtensils: boolean;
  kitchenNote: string;
}

export interface MemberState {
  isLoggedIn: boolean;
  account: string;
  displayName: string;
  points: number;
  provider?: string;
}
