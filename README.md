# 선물하기 백오피스 UI

선물하기 서비스의 관리자 백오피스 UI입니다. Tailwind CSS 기반의 깔끔하고 모던한 디자인으로 구현되었습니다.

## 주요 페이지

### 1. 카테고리 (`/src/pages/category.html`)
- KT알파 카테고리와 전시 카테고리 매핑 관리
- 노출여부 설정
- 전시 카테고리 관리 모달

### 2. 선물 꾸미기 (`/src/pages/decoration.html`)
- 배너/템플릿 목록 조회
- 배너/템플릿 등록/수정 (`/src/pages/decoration-create.html`)
- 카테고리 관리 모달

### 3. 상품 (`/src/pages/product.html`)
- 전체 상품 목록 조회
- 상품 상세 정보 (`/src/pages/product-detail.html`)
- 노출여부 설정

### 4. 주문 (`/src/pages/order.html`) - 기본 페이지
- 주문 목록 조회
- 주문 상세 (`/src/pages/order-detail.html`)
- 환불 거래 생성 (`/src/pages/order-refund.html`)

### 5. 금칙어 관리 (`/src/pages/banned-keyword.html`)
- 준비 중 페이지

## 기술 스택

- **HTML5** - 시맨틱 마크업
- **Tailwind CSS** - 유틸리티 기반 스타일링
- **Vite** - 빠른 개발 서버 및 빌드 도구

## 디자인 시스템

shadcn/ui 스타일을 적용한 일관된 디자인:

- **색상 시스템**: CSS 변수 기반 테마
- **컴포넌트**: 버튼, 카드, 테이블, 폼, 모달 등
- **반응형**: 모바일부터 데스크톱까지 대응
- **접근성**: 시맨틱 HTML 및 ARIA 속성

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

### 3. 빌드

```bash
npm run build
```

빌드된 파일은 `dist/` 디렉토리에 생성됩니다.

### 4. 프리뷰

```bash
npm run preview
```

## 프로젝트 구조

```
.
├── index.html              # 메인 페이지 (대시보드)
├── src/
│   ├── pages/             # 각 페이지 HTML 파일
│   │   ├── category.html
│   │   ├── decoration.html
│   │   ├── decoration-create.html
│   │   ├── product.html
│   │   ├── product-detail.html
│   │   ├── order.html
│   │   ├── order-detail.html
│   │   ├── order-refund.html
│   │   └── banned-keyword.html
│   ├── styles/
│   │   └── main.css       # Tailwind CSS 진입점
│   └── main.js            # JavaScript 진입점
├── docs/                   # PDCA 문서
│   ├── 01-plan/           # 기획 문서
│   ├── 02-design/         # 설계 문서
│   ├── 03-do/             # 개발 기록
│   ├── 04-check/          # 검증 결과
│   └── 05-act/            # 개선 사항
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 주요 기능

### 공통
- 일관된 사이드바 네비게이션
- 검색 필터 (상태, 키워드 등)
- 페이지네이션
- 모달 팝업
- 반응형 테이블

### 인터랙션
- 토글 스위치 (노출여부)
- 드롭다운 선택
- 이미지 업로드 (미리보기)
- 폼 유효성 검사
- 행 클릭 네비게이션

## 디자인 특징

- **깔끔한 레이아웃**: 여백과 그리드 시스템을 활용한 명확한 구조
- **시각적 계층**: 타이포그래피와 색상을 통한 정보 우선순위 표현
- **인터랙티브 피드백**: 호버, 포커스 상태의 명확한 시각적 변화
- **일관성**: 모든 페이지에서 동일한 디자인 패턴 적용

## 브라우저 지원

- Chrome (최신 버전)
- Firefox (최신 버전)
- Safari (최신 버전)
- Edge (최신 버전)
