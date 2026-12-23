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
  'https://lh3.googleusercontent.com/aida/ALJJyrAc5OBcLU6Wo91WHgO5Jvh-3RiGriWjVP2x5IFSz9ySmNRyGK044wciLoT4em_kCy97dRrlZ4pRNeTIuikK17FZZnHt8IETNQwaiRWLCZ9hLrGna0qOHaDu1cAJhtJSW7gfg6-VZY7cIVRoQOs-1364gDUfLKuFQO20B5U3LbsZrwHoELgOgbKXgJ6cFlYu3xS-bRf6ybZ1hqkaLWnnl88uL2DpDWJDCfRju-bTdDm2B4LTH2mRHEk4rDo';

export const COURIER_AVATAR_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrD5MzPGBdYGAteGlJM9rDDAdqsluBFyQruXy9uDOTkNTylm7wetjc6PZjtGKoQE77ZQuDMUTzY6S9cfUEqLqp0idIP3JBJIH8FjyST2aBzXWG-8DFtfX97IgXX7j4iXCmbGmz5kYzybn7IBmxCPMNn8lfNIb1YWPQI2Tz107zjsp3bGbkU1WRT152RTYy36Qt1mmYHKSuQaBZ5FVODj7Ohs-_o5tIqdc2G5UO-SNfPg_1R_PuxcfSPbjg';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'matsusaka-bento',
    name: '炙燒松阪豬定食',
    category: 'bento',
    price: 280,
    shortDesc: '直火焦香松阪豬，搭季節漬物',
    fullDesc: '直火焦香松阪豬，搭配台梗九號越光米與季節漬物',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDof_QeN11ZKpgbny-GgJ6EcUBmvJKzpaMSnFSRul5kP6Y5tPMgI0ETM91MOLD9w3eVAV9EcCD2-erj6wvdWhTvCYxuwpPWhs7C3q5j01HOPwoOTDAfowNYBsALJIWjkQv4KVyIu0c43n-cAMfgp3v3titXMz9qczjeNSGjzIAHwkwa1CyEjSxLh2xgIiBTHiGPP-jWHlHTcFs7qGzc6QUlwv9rrFiy844xmq4mCCDu5iKjr3dFoNaW5Vui50Ff',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrDXjjWdirjga4paJoeHZQBgd1T4t0094blNzhrQp49y4nxzkdHbFvZWLQ-CIMSBy7-AO4SqADAmwe4lcmkfRy4IPW9le8bnLWcjzkBnNm9tg72LhcYZwQbnvEB9TR26Ap9hPamn-maStgg8M1_LVIwiTLxB40pxAvdtMDaMs4MiWEwPPomDGQLl4b9VtDEZQfl3djaPGi90W7MILo-yAODuCXCv2cmajtLPcnjTpMcBbsbLmBzWKPrOweIZPkcSIQ',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrAOGzOHGzCcyIJi2oG2zmmP7ONWoLdPcPMP8_WC6NRjI9IjXRuQ6WmZ7jyXOQ9M5bXubtnJ1LDGgpo_p8Ts2S3nlOGhSP0h53fglZDKA4JJZyAzgyXWjkygpcng1PRQS3a18B8Nj5xNMHJGB9F2cMaHTHyRgAAsq9ZpzNVD1Xw-VJHGmi0zVuhR5Ms_Gt63vX_O65Eat91c2ZrPD87ZNScQ4qQ-4SEgIGK-gxd8j3J1_wy3mCbcukTI',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrD124mPNj7BP8j8-tvzILkp_Ch7lz2GMhGdPMw62xTD6f3ysdjFVKGzMv7u3u0l9yfy7euQu88bmhDYC_D5bPMKlnw6kvTXc8YL0sWTIw4Xvw98YLUn6VLS02WGDMyI4wma_Cd8Tr6ocWgT2fyRnWqjHY0keKvt_dCov7LX5ivl_fQfFhrGnn7lUE7Lhye33rzgF5OWrMF0iN2_KcNavWiDourU6PvNN5PtHJA6Zo-nK5Z3VHjUX1XerJnglQ',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrC3PIMlUWlghlZtqfJcS2vneQhDpv09oGVc3UPUg1CBEdmXK7DpDbn_wU_RgwbnLKZ2TcDN57Lt0-hHBJcQ-18NOQ274XyTu1FSDU3jCcL7HATYcLWnnLqyT_hXgAsRKtx0hSvyr4QeWbBoiv5BHNuT5uf2Q3gcfLb-mVtGSICW_EozbzUjrJrtGn62RXWRjUS5bHAgSiikdvi-t40TUXJF9SoxvB5tNSWWwQTkB1gA0pUOSwGVSssCABLxCpXwaw',
  },
  {
    id: 'beef-donburi',
    name: '炭火炙燒牛五花丼',
    category: 'donburi',
    price: 240,
    shortDesc: '牛五花、秘製燒肉醬與蔥花',
    fullDesc: '油花豐潤牛五花佐秘製烤肉醬，搭蔥花與溫泉蛋黃',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAa8k7EW9GQKIzSWSHNPjtOIEh39VcL_Lw8YQUsB2RNpCxXxTPLVpZ5lkSPgTtuaIF2gAIJ8D70I4WFOF_G2TiIwb1d2HK4L627kXhUAcQKgH0eWQzlUWhfbP13HxcwhXM_ljJQL8X4c32K6V87cCBtdSnVocg-dYW5xTqDixsuzHxC0LN69CYsnT5YZBzmDjC0oyZv_FI98UzjdswAePIT86Yvj5jFpCnhooh07hbGaSKfUaYSpIElDKzzAA',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrCMoviTl72i4nJlHp6cz_pdcsfmom7L_6AGB6ZXl9_JBEdq6F3MoXrd2atZeo7rduipDcorGetcPVBjhb1ojXKWom4fiPjWOTBIHPzJwc6bvHIxnGsfurAfozvK6ChzZ27kawKs9prwHot4f_26tr1Cmhd5VpK6BDoyGBXVlco-_rP4HuWrlF3r61YxEXg05Sk6HQUt2FYP01SSXCxglaHyp5em3rOL1k8AAl3aNd-2Xa9pjmWY9AKQkyb5Vw',
  },
  {
    id: 'chicken-donburi',
    name: '照燒炭烤雞腿丼',
    category: 'donburi',
    price: 200,
    shortDesc: '去骨雞腿排、炭烤照燒醬',
    fullDesc: '去骨溫體雞腿排炭烤至外皮微酥，淋上照燒醬汁',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCdaX5k6iQ5lzviGpQboGprAddItCnDhX0nYviu6r84tw_-re31q-2vYHeAFfgHeDnzrkda7HdOKRY4m2xn4rnuDnrc42ymvWRYKfxQpomjfPyJTTn6F7pBwl_DLUPpvD9DnUDtVOQBxn-Lx9MvHkSndKYhnkvxf_pAVD4nRxRCisLPzZ6IyZFkXji-IkrBW3RwzVG4vV81Y0JiTJZnbgWLlEohJqhYFXVoLhLkKb-ROD589YQshzLh_NlyDMdS',
  },
  {
    id: 'karaage',
    name: '手作唐揚雞塊',
    category: 'side',
    price: 130,
    shortDesc: '秘製蒜香醃料、柚子美乃滋',
    fullDesc: '去骨雞腿肉現炸金黃，搭配自製柚子美乃滋',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCb-Q1E6YU6jqFJgyLW8m0qkE7ZnvQMSuXqqhYsZET_TjUnhqm_uQHl3v91sG3hCFPkETHazE9I2CaBmn5VdKD_m1ZZnW5oG3IvvplKRv6PHOaShnc2WapJ_K7sKwif0E9ZS4YpZCYlekYsrGTsBEwiZ87OyUAK4DnhHL25wJ_Kg8zlr9hfotOIghx3w1rmFBL9THiXzlhY697mJknLC3gbsNsuASbKZOd4O_pviRR4W4gUJHrj',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrAYiLN-HKIB1GD5nIf2sjYDlSQxHE3UF1LuPrniMI193kSWFnOFmV6qShXhfvTF99_2HwXINxemyN4UvbdH5-tqFMZYt3ZsmXbp0juzHu_4SVjxV29mCNGnm6LhSbS90yaNBJ165dlzjOqMkAGm7TocOmK865UnJV4PZuBgK9SbusxDIlYKRzUvS0mDDQPMPJrZyjBklxWDB0KtoGgqRQ9e7ILwWEcvz0TPirDXYZ-egdcSDrk9kQ',
  },
  {
    id: 'tempura-platter',
    name: '綜合野菜天婦羅拼盤',
    category: 'side',
    price: 140,
    shortDesc: '栗子南瓜、紫地瓜與鮮香菇',
    fullDesc: '栗子南瓜、紫地瓜、鮮香菇現炸酥脆，附抹茶海鹽',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCI9ouQfpDPeSgo0REaBbraeciBGwdMhczz-UEMIPr0mEk_sDM96gZV65Eb60o_z3JiuHEwpaGqTK37A8N2PGUcCNaCFXmyRTT0LK27Wa6BCDeDABddAlMWWBBsvZByqAQ3pWOi5qEldfQgemuAMRGXiToTwIArk2dw0K-LATtoUH64b1bRgK05LdC5mlA-HGeigxyL_nSy2A3JfPLIos_GfSbpAOVnejRpNNFgelgztTKNW5Bp60maPOTWA7mMYA',
  },
  {
    id: 'hojicha-latte',
    name: '京都焙茶鮮奶',
    category: 'drink',
    price: 95,
    shortDesc: '低溫慢焙茶葉、小農鮮乳',
    fullDesc: '低溫慢焙茶葉搭配小農鮮乳，溫潤不苦澀',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAPc2y7UvYgW6cFzn-7OE03znTMhyrPNU0yzxTLN3rZxvr2OG3LgH8caGUHXh4YsN0fgAqmyZ_8cZZUCIr5PViDgeFY7gG31RTSEBr4jLmtRvtgtcB0zcZiL-uAijjQ7y3ZcVmO-Y3KErFAWG0H-FEL398NEdoNw5ePf3mKtv53ELhRdkwPjBOcLqfDST11g4XH9ftp6IQRw6BgQFebv85fBiyY8MMBiBFLkNoo04PUPeNaLxrmi-hOusF37mk',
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
