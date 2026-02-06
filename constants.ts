import { ContentType, ContentItem, NavItem } from './types';

export const COLORS = {
  primary: '#2563EB',
  secondary: '#F59E0B',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#1E293B'
};

export const NAV_ITEMS: NavItem[] = [
  { label: '홈', path: '/' },
  { label: '비디오', path: '/videos' },
  { label: '아티클', path: '/articles' },
  { label: '리소스', path: '/resources' },
  { label: '커뮤니티', path: '/community' },
];

export const MOCK_CONTENT: ContentItem[] = [
  {
    id: '1',
    type: ContentType.VIDEO,
    title: '2024년 하반기 인스타그램 알고리즘 완벽 분석',
    description: '최근 변경된 릴스 노출 로직과 해시태그 전략에 대해 상세히 알아봅니다.',
    thumbnail: 'https://picsum.photos/seed/marketing1/800/600',
    author: { name: '김마케터', avatar: 'https://picsum.photos/seed/user1/100/100' },
    date: '2023-10-15',
    duration: '12:45',
    tags: ['Instagram', 'Algorithm', 'Social'],
    url: '#'
  },
  {
    id: '2',
    type: ContentType.ARTICLE,
    title: '스타트업 초기 마케팅: 0원에서 1억 매출까지',
    description: '예산이 부족한 초기 스타트업이 반드시 챙겨야 할 그로스 해킹 전략 가이드.',
    thumbnail: 'https://picsum.photos/seed/marketing2/800/800', // Portrait aspect
    author: { name: '이창업', avatar: 'https://picsum.photos/seed/user2/100/100' },
    date: '2023-10-14',
    readTime: '8 min',
    tags: ['Growth', 'Startup', 'Case Study'],
    url: '#'
  },
  {
    id: '3',
    type: ContentType.RESOURCE,
    title: '2024 마케팅 KPI 대시보드 템플릿 (Google Sheets)',
    description: '성과 측정을 위한 필수 KPI가 자동 수식으로 포함된 실무용 템플릿입니다.',
    thumbnail: 'https://picsum.photos/seed/marketing3/800/500',
    author: { name: '박데이터', avatar: 'https://picsum.photos/seed/user3/100/100' },
    date: '2023-10-12',
    price: 'Free',
    downloadCount: 1250,
    tags: ['Template', 'Excel', 'Productivity'],
    url: '#'
  },
  {
    id: '4',
    type: ContentType.COMMUNITY,
    title: '주니어 마케터들의 연봉 협상 노하우 공유',
    description: '1-3년차 마케터들이 이야기하는 현실적인 연봉 테이블과 협상 팁.',
    thumbnail: 'https://picsum.photos/seed/marketing4/800/400',
    author: { name: '커뮤니티봇', avatar: 'https://picsum.photos/seed/user4/100/100' },
    date: '2023-10-16',
    commentCount: 45,
    tags: ['Career', 'Discussion'],
    url: '#'
  },
  {
    id: '5',
    type: ContentType.VIDEO,
    title: 'GA4 전환 세팅, 아직도 어려우신가요?',
    description: '이벤트 설정부터 맞춤 보고서 생성까지 10분 만에 끝내는 실전 가이드.',
    thumbnail: 'https://picsum.photos/seed/marketing5/800/600',
    author: { name: '최분석', avatar: 'https://picsum.photos/seed/user5/100/100' },
    date: '2023-10-11',
    duration: '18:20',
    tags: ['GA4', 'Analytics', 'Tutorial'],
    url: '#'
  },
  {
    id: '6',
    type: ContentType.ARTICLE,
    title: '브랜드 스토리텔링의 5가지 법칙',
    description: '고객의 마음을 움직이는 브랜드 서사를 만드는 구체적인 방법론.',
    thumbnail: 'https://picsum.photos/seed/marketing6/800/1000', // Tall image
    author: { name: '정브랜', avatar: 'https://picsum.photos/seed/user6/100/100' },
    date: '2023-10-10',
    readTime: '12 min',
    tags: ['Branding', 'Copywriting'],
    url: '#'
  },
  {
    id: '7',
    type: ContentType.RESOURCE,
    title: '고화질 무료 상업용 이미지 사이트 모음집 PDF',
    description: '저작권 걱정 없이 사용할 수 있는 사이트 50곳을 정리했습니다.',
    thumbnail: 'https://picsum.photos/seed/marketing7/800/600',
    author: { name: '김디자인', avatar: 'https://picsum.photos/seed/user7/100/100' },
    date: '2023-10-09',
    price: 'Free',
    downloadCount: 3400,
    tags: ['Design', 'Resource', 'PDF'],
    url: '#'
  },
  {
    id: '8',
    type: ContentType.VIDEO,
    title: 'B2B 마케팅 리드 제네레이션 전략',
    description: '잠재 고객을 발굴하고 영업 기회로 연결하는 B2B 마케팅의 정석.',
    thumbnail: 'https://picsum.photos/seed/marketing8/800/600',
    author: { name: '오세일', avatar: 'https://picsum.photos/seed/user8/100/100' },
    date: '2023-10-08',
    duration: '45:00',
    tags: ['B2B', 'Sales', 'Strategy'],
    url: '#'
  },
];
