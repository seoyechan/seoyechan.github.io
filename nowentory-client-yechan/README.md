# Nowentory Client

가구 재고 통합 관리 플랫폼의 프론트엔드 애플리케이션

## 🛠️ 기술 스택

- **Framework**: Next.js (Pages Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Package Manager**: npm

## 📋 사전 요구사항

- Node.js (v20.11.1 LTS 권장)
- npm

## 🚀 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경변수 설정

개발 환경용 `.env.local` 파일이 이미 설정되어 있습니다.

```bash
# .env.local (개발 환경)
NEXT_PUBLIC_API_BASE_URL=http://localhost:10089/api/v1
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 으로 접속

## 🏗️ 빌드 및 배포

### 1. 로컬에서 빌드 테스트

```bash
# 로컬 API 서버용 빌드
npm run build:dev

# 빌드된 애플리케이션 실행
npm run start
```

### 2. 운영용 빌드 (권장 배포 방법)

```bash
# 운영 서버 API용 빌드
npm run build

# 빌드 결과물 확인
ls -la .next/
```

### 3. 서버 배포

**중요**: 환경변수 설정 불필요! 빌드 시점에 이미 설정됨

#### 배포할 파일들

```
📁 FTP로 업로드:
├── .next/              # 빌드 결과물 (필수)
├── node_modules/       # 의존성 (또는 서버에서 npm install)
├── package.json        # 패키지 정보
├── package-lock.json   # 의존성 잠금
└── next.config.js      # Next.js 설정
```

#### 서버에서 실행

```bash
# 의존성 설치 (node_modules 업로드하지 않은 경우)
npm install --production

# PM2로 실행
pm2 start npm --name "nowentory-client" -- run start

# PM2 프로세스 상태 확인
pm2 status

# 재시작
pm2 restart nowentory-client

# 로그 확인
pm2 logs nowentory-client
```

#### PM2 설치 (서버에 PM2가 없는 경우)

```bash
# PM2 설치
npm install -g pm2
```

## 📁 프로젝트 구조

```
src/
  components/
    ui/           # 재사용 가능한 기본 UI 컴포넌트
    layout/       # Header, Footer, Sidebar 등 레이아웃
    feature/      # 비즈니스 로직이 포함된 기능별 컴포넌트
  pages/          # Next.js 페이지 라우팅
  hooks/          # 커스텀 훅
  lib/            # API 클라이언트, 유틸리티
  store/          # Zustand 상태 관리
  types/          # TypeScript 타입 정의
  styles/         # 글로벌 CSS
```

## 🔧 개발 가이드라인

### 컴포넌트 개발 원칙

1. **기존 공통 컴포넌트 우선 확인**
2. **재사용 가능한 Props 인터페이스 설계**
3. **TypeScript 타입 정의 필수**
4. **JSDoc 주석 작성**

### 코딩 컨벤션

- **컴포넌트**: PascalCase
- **함수/변수**: camelCase
- **상수**: UPPER_SNAKE_CASE
- **들여쓰기**: 2칸
- **따옴표**: 홑따옴표

## 🌐 API 연동

API 클라이언트는 `src/lib/api.ts`에서 관리됩니다.

```typescript
import { apiClient } from '@/lib/api';

// 사용 예시
const response = await apiClient.get('/products');
const result = await apiClient.post('/auth/login', { userId, password });
```

## 🔐 환경변수

### 개발 환경
- `.env.local`: 로컬 개발용 (Git에서 제외)

### 운영 환경
- 서버에서 직접 환경변수 설정
- `.env` 파일은 배포하지 않음

### 사용 가능한 환경변수

- `NEXT_PUBLIC_API_BASE_URL`: API 서버 베이스 URL

## 🛠️ 스크립트 명령어

```bash
npm run dev          # 개발 서버 실행 (localhost API 사용)
npm run build        # 운영용 빌드 (https://api.nowentory.com 사용)
npm run build:dev    # 로컬 테스트용 빌드 (localhost API 사용)
npm run start        # 빌드된 앱 실행
npm run lint         # ESLint 검사
npm run type-check   # TypeScript 타입 검사
```

### 📋 빌드 명령어 사용 가이드

| 명령어 | 용도 | API URL |
|--------|------|---------|
| `npm run dev` | 개발 | `localhost:10089` |
| `npm run build:dev` | 로컬 빌드 테스트 | `localhost:10089` |
| `npm run build` | 운영 배포 | `https://api.nowentory.com` |

## 📚 참고 문서

- [Next.js 문서](https://nextjs.org/docs)
- [TypeScript 가이드](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Zustand](https://zustand-demo.pmnd.rs/)

## ⚠️ 주의사항

1. **환경변수 파일 (.env*) 은 절대 배포하지 마세요**
2. **API 키나 민감한 정보는 클라이언트에 노출되지 않도록 주의**
3. **배포용은 `npm run build`, 로컬 테스트용은 `npm run build:dev` 사용**
4. **빌드 시점에 API URL이 결정되므로 올바른 명령어 사용 필수**

## 🐛 트러블슈팅

### API 연결 실패
1. **올바른 빌드 명령어 사용 확인**:
   - 개발: `npm run dev`
   - 로컬 테스트: `npm run build:dev && npm run start`  
   - 운영 배포: `npm run build` → FTP 업로드 → `npm run start`
2. 백엔드 서버 실행 상태 확인
3. 브라우저 개발자도구 Network 탭에서 실제 API 요청 URL 확인

### 빌드 오류
1. 의존성 재설치: `rm -rf node_modules package-lock.json && npm install`
2. TypeScript 타입 검사: `npm run type-check`
3. 캐시 삭제: `rm -rf .next`

### 배포 후 localhost로 API 요청하는 경우
- **원인**: `npm run build:dev`로 빌드했거나 로컬에서 잘못 빌드함
- **해결**: `npm run build`로 다시 빌드 후 배포