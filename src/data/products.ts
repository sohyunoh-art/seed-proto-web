export type Category = '디지털기기' | '가구/인테리어' | '유아동' | '생활가전'

export interface Product {
  id: number
  title: string
  category: Category
  location: string
  postedAt: string
  price: number
  chats: number
  likes: number
  emoji: string
  gradient: string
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
    emoji: '🎧',
    gradient: 'linear-gradient(135deg, #e0e7ff, #c7d2fe)',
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
    emoji: '🪑',
    gradient: 'linear-gradient(135deg, #fef3c7, #fde68a)',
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
    emoji: '📱',
    gradient: 'linear-gradient(135deg, #fce7f3, #fbcfe8)',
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
    emoji: '🚲',
    gradient: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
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
    emoji: '🧺',
    gradient: 'linear-gradient(135deg, #e0f2fe, #bae6fd)',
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
    emoji: '🛋️',
    gradient: 'linear-gradient(135deg, #f3e8ff, #e9d5ff)',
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
    emoji: '🧸',
    gradient: 'linear-gradient(135deg, #ffe4e6, #fecdd3)',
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
    emoji: '💨',
    gradient: 'linear-gradient(135deg, #fef9c3, #fef08a)',
  },
]

export function formatPrice(price: number): string {
  return `${price.toLocaleString('ko-KR')}원`
}
