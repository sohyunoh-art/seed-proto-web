export type Category = '디지털기기' | '가구/인테리어' | '유아동' | '생활가전'

export interface Seller {
  name: string
  location: string
  temperature: number
}

export interface Product {
  id: number
  title: string
  category: Category
  location: string
  postedAt: string
  price: number
  chats: number
  likes: number
  views: number
  emoji: string
  gradient: string
  description: string
  seller: Seller
}

export const CATEGORIES: Category[] = ['디지털기기', '가구/인테리어', '유아동', '생활가전']

export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: '에어팟 프로 2세대 (미개봉)',
    category: '디지털기기',
    location: '역삼동',
    postedAt: '10분 전',
    price: 180000,
    chats: 2,
    likes: 5,
    views: 42,
    emoji: '🎧',
    gradient: 'linear-gradient(135deg, #e0e7ff, #c7d2fe)',
    description:
      '선물 받았는데 이미 쓰고 있는 제품이 있어서 판매합니다.\n미개봉 새제품이고 비닐도 안 뜯었어요.\n직거래는 역삼역 근처에서 가능합니다.',
    seller: { name: '당근이', location: '역삼동', temperature: 41.2 },
  },
  {
    id: 2,
    title: '원목 식탁 의자 4개 일괄',
    category: '가구/인테리어',
    location: '논현동',
    postedAt: '1시간 전',
    price: 45000,
    chats: 0,
    likes: 3,
    views: 28,
    emoji: '🪑',
    gradient: 'linear-gradient(135deg, #fef3c7, #fde68a)',
    description:
      '이사하면서 정리합니다. 원목 식탁 의자 4개 일괄 판매해요.\n사용감은 있지만 흔들림 없이 튼튼합니다.\n직접 가져가실 분만 연락 주세요.',
    seller: { name: '논현정리왕', location: '논현동', temperature: 37.8 },
  },
  {
    id: 3,
    title: '아이패드 에어 5세대 64GB 스타라이트',
    category: '디지털기기',
    location: '역삼동',
    postedAt: '2시간 전',
    price: 520000,
    chats: 7,
    likes: 12,
    views: 156,
    emoji: '📱',
    gradient: 'linear-gradient(135deg, #fce7f3, #fbcfe8)',
    description:
      '작년에 구매했고 케이스 씌워서 깨끗하게 사용했습니다.\n기스 없고 배터리 효율 97%입니다.\n박스, 충전기 모두 있어요. 애플펜슬은 별도 문의 주세요.',
    seller: { name: '애플러버', location: '역삼동', temperature: 39.4 },
  },
  {
    id: 4,
    title: '유아 자전거 (16인치, 보조바퀴 포함)',
    category: '유아동',
    location: '삼성동',
    postedAt: '3시간 전',
    price: 35000,
    chats: 1,
    likes: 4,
    views: 51,
    emoji: '🚲',
    gradient: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
    description:
      '아이가 커서 더 이상 타지 않아 판매합니다.\n보조바퀴 포함이고 브레이크 잘 듣습니다.\n아파트 단지 내에서만 타서 상태 좋아요.',
    seller: { name: '삼성동아빠', location: '삼성동', temperature: 42.7 },
  },
  {
    id: 5,
    title: 'LG 통돌이 세탁기 12kg',
    category: '생활가전',
    location: '대치동',
    postedAt: '4시간 전',
    price: 150000,
    chats: 3,
    likes: 8,
    views: 89,
    emoji: '🧺',
    gradient: 'linear-gradient(135deg, #e0f2fe, #bae6fd)',
    description:
      '이사 가는 집에 빌트인 세탁기가 있어서 판매합니다.\n3년 사용했고 고장 한 번 없었습니다.\n분리 및 운반은 구매자 부담이에요.',
    seller: { name: '대치주민', location: '대치동', temperature: 36.5 },
  },
  {
    id: 6,
    title: '북유럽풍 3인 소파 (패브릭)',
    category: '가구/인테리어',
    location: '역삼동',
    postedAt: '5시간 전',
    price: 220000,
    chats: 5,
    likes: 9,
    views: 134,
    emoji: '🛋️',
    gradient: 'linear-gradient(135deg, #f3e8ff, #e9d5ff)',
    description:
      '작년 초에 구매한 패브릭 소파입니다.\n커버 분리 세탁 가능하고 최근에 세탁 완료했어요.\n반려동물, 흡연 없는 집에서 사용했습니다.',
    seller: { name: '인테리어덕후', location: '역삼동', temperature: 45.1 },
  },
  {
    id: 7,
    title: '뽀로로 주방놀이 세트',
    category: '유아동',
    location: '논현동',
    postedAt: '어제',
    price: 20000,
    chats: 0,
    likes: 2,
    views: 19,
    emoji: '🧸',
    gradient: 'linear-gradient(135deg, #ffe4e6, #fecdd3)',
    description:
      '구성품 다 있고 소리도 잘 나요.\n아이가 잘 갖고 놀았는데 이제 관심이 없어져서 내놓습니다.\n소독 후 드릴게요.',
    seller: { name: '쌍둥이맘', location: '논현동', temperature: 38.9 },
  },
  {
    id: 8,
    title: '다이슨 에어랩 컴플리트 (풀박스)',
    category: '생활가전',
    location: '삼성동',
    postedAt: '어제',
    price: 390000,
    chats: 11,
    likes: 21,
    views: 287,
    emoji: '💨',
    gradient: 'linear-gradient(135deg, #fef9c3, #fef08a)',
    description:
      '선물 받고 몇 번 사용 안 한 에어랩 컴플리트입니다.\n구성품 전부 있고 박스 포함 풀박스예요.\n정품 등록 안 되어 있어서 AS 등록 가능합니다.\n네고는 정중히 사양할게요.',
    seller: { name: '미니멀리스트', location: '삼성동', temperature: 40.3 },
  },
]

export function formatPrice(price: number): string {
  return `${price.toLocaleString('ko-KR')}원`
}
