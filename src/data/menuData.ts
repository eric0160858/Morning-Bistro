import { ChatMessage, MenuItem, OrderRecord, StoreBranch } from '../types';

export const STORE_BRANCHES: StoreBranch[] = [
  {
    id: 'zhongxiao',
    name: '忠孝敦化店',
    address: '台北市大安區忠孝東路四段 181 巷 12 號',
    hours: '11:00–21:00',
    pickupEta: '約 15–20 分鐘',
    deliveryEta: '約 30–40 分鐘',
    gpsLabel: '25.0419° N, 121.5512° E',
    wgs84: '25.041928, 121.551204',
    landmark: '忠孝敦化捷運站 2 號出口旁巷內',
  },
  {
    id: 'xinyi',
    name: '信義松菸店',
    address: '台北市信義區忠孝東路四段 553 巷 24 號',
    hours: '11:00–21:30',
    pickupEta: '約 12–18 分鐘',
    deliveryEta: '約 25–35 分鐘',
    gpsLabel: '25.0431° N, 121.5638° E',
    wgs84: '25.043105, 121.563842',
    landmark: '市政府捷運站 1 號出口步行 5 分鐘',
  },
  {
    id: 'zhongshan',
    name: '中山南西店',
    address: '台北市大同區南京西路 18 巷 6 弄 8 號',
    hours: '11:30–21:00',
    pickupEta: '約 15–22 分鐘',
    deliveryEta: '約 30–45 分鐘',
    gpsLabel: '25.0527° N, 121.5198° E',
    wgs84: '25.052714, 121.519803',
    landmark: '中山捷運站 1 號出口旁巷內',
  },
];

export const DELIVERY_MAP_IMAGE =
  import.meta.env.BASE_URL + 'images/track-1.jpg';

export const COURIER_AVATAR_IMAGE =
  import.meta.env.BASE_URL + 'images/track-2.jpg';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'matsusaka-bento',
    name: '炙燒松阪豬定食',
    category: 'bento',
    price: 280,
    shortDesc: '直火焦香松阪豬，搭季節漬物',
    fullDesc: '直火焦香松阪豬，搭配台梗九號越光米與季節漬物',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-1.jpg',
    badge: '本季主廚限定',
    badgeVariant: 'primary',
    isFeaturedSlide: true,
  },
  {
    id: 'salmon-ochazuke',
    name: '炙燒鮭魚茶泡飯',
    category: 'bento',
    price: 260,
    shortDesc: '柴魚昆布高湯、現磨山葵',
    fullDesc: '手沖柴魚昆布高湯，佐炙燒挪威鮭魚與脆海苔絲',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-2.jpg',
    badge: '職人湯泡飯',
    badgeVariant: 'tertiary',
    isFeaturedSlide: true,
    isChefSignature: true,
  },
  {
    id: 'saba-set',
    name: '柚香鹽烤鯖魚定食',
    category: 'bento',
    price: 240,
    shortDesc: '薄鹽熟成鯖魚、清香柚子胡椒',
    fullDesc: '薄鹽熟成鯖魚佐現榨檸檬與清香柚子胡椒',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-3.jpg',
    badge: '每日鮮魚',
    badgeVariant: 'secondary',
    isFeaturedSlide: true,
    isChefSignature: true,
  },
  {
    id: 'tonkatsu-set',
    name: '厚切里肌炸豬排定食',
    category: 'bento',
    price: 290,
    shortDesc: '黑豚厚切里肌、現磨芝麻豬排醬',
    fullDesc: '嚴選台灣黑豚厚切里肌，現炸酥脆金黃，附現磨白芝麻豬排醬',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-4.jpg',
    badge: '新登場',
    badgeVariant: 'primary',
  },
  {
    id: 'ebi-tempura-set',
    name: '金黃鮮蝦天婦羅定食',
    category: 'bento',
    price: 310,
    shortDesc: '大草蝦雙尾、時蔬天婦羅與蘿蔔泥',
    fullDesc: '兩尾大草蝦搭配季節時蔬酥炸，佐蘿蔔泥柴魚天婦羅醬汁',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-5.jpg',
  },
  {
    id: 'beef-donburi',
    name: '炭火炙燒牛五花丼',
    category: 'donburi',
    price: 240,
    shortDesc: '牛五花、秘製燒肉醬與蔥花',
    fullDesc: '油花豐潤牛五花佐秘製烤肉醬，搭蔥花與溫泉蛋黃',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-6.jpg',
    badge: '人氣',
    badgeVariant: 'primary',
  },
  {
    id: 'pork-donburi',
    name: '秘醬炭烤豬五花丼',
    category: 'donburi',
    price: 210,
    shortDesc: '厚切豬五花、甘甜醬油露',
    fullDesc: '厚切台灣豬五花直火逼油焦香，刷上甘甜醬油露',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-7.jpg',
  },
  {
    id: 'chicken-donburi',
    name: '照燒炭烤雞腿丼',
    category: 'donburi',
    price: 200,
    shortDesc: '去骨雞腿排、炭烤照燒醬',
    fullDesc: '去骨溫體雞腿排炭烤至外皮微酥，淋上照燒醬汁',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-8.jpg',
  },
  {
    id: 'karaage',
    name: '手作唐揚雞塊',
    category: 'side',
    price: 130,
    shortDesc: '秘製蒜香醃料、柚子美乃滋',
    fullDesc: '去骨雞腿肉現炸金黃，搭配自製柚子美乃滋',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-9.jpg',
    badge: '人氣加點 Top 1',
    badgeVariant: 'primary',
    isFeaturedSlide: true,
    isPopularPairing: true,
  },
  {
    id: 'onigiri',
    name: '炙燒味噌烤飯糰',
    category: 'side',
    price: 90,
    shortDesc: '赤味噌刷醬微烤（兩入）',
    fullDesc: '赤味噌刷醬微烤外皮，包覆脆海苔（一份兩入）',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-10.jpg',
  },
  {
    id: 'tempura-platter',
    name: '綜合野菜天婦羅拼盤',
    category: 'side',
    price: 140,
    shortDesc: '栗子南瓜、紫地瓜與鮮香菇',
    fullDesc: '栗子南瓜、紫地瓜、鮮香菇現炸酥脆，附抹茶海鹽',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-11.jpg',
  },
  {
    id: 'hojicha-latte',
    name: '京都焙茶鮮奶',
    category: 'drink',
    price: 95,
    shortDesc: '低溫慢焙茶葉、小農鮮乳',
    fullDesc: '低溫慢焙茶葉搭配小農鮮乳，溫潤不苦澀',
    imageUrl:
      import.meta.env.BASE_URL + 'images/meal-12.jpg',
    isPopularPairing: true,
  },
];

export const INITIAL_ORDER: OrderRecord = {
  orderNumber: '#A042',
  status: 'delivering',
  placedAt: '12:14',
  etaText: '預計 8 分鐘內送達',
  etaClock: '12:28',
  distanceMeters: 420,
  fulfillmentMode: 'delivery',
  storeName: '忠孝敦化店',
  deliveryAddress: '校園教學大樓一樓（示範）',
  itemsSummary: '炙燒松阪豬定食等 2 項',
  totalAmount: 390,
  paymentMethod: 'LINE Pay',
  noUtensils: true,
  kitchenNote: '',
};

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'courier',
    text: '外送員：已取餐出發，預計 8 分鐘抵達定位點。',
    time: '12:20',
  },
];
