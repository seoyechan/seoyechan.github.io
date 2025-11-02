# www.cochan.co.kr 도메인 배포 가이드

## 🚀 배포 방법 선택

### 방법 1: Vercel (추천 - 가장 간단)

Vercel은 Next.js 개발사에서 만든 플랫폼으로, 무료 플랜도 제공하고 자동 배포가 가능합니다.

#### 1단계: Vercel 계정 생성 및 프로젝트 연결

1. [Vercel](https://vercel.com)에 가입
2. GitHub/GitLab/Bitbucket에 코드 업로드
3. Vercel 대시보드에서 "New Project" 클릭
4. 레포지토리 선택 및 Import

#### 2단계: 환경변수 설정

Vercel 프로젝트 설정에서:
- `NEXT_PUBLIC_API_BASE_URL` = `https://api.nowentory.com/api/v1` (또는 실제 API URL)

#### 3단계: 도메인 연결

1. Vercel 프로젝트 → Settings → Domains
2. "Add Domain" 클릭
3. `www.cochan.co.kr` 입력
4. Vercel이 제공하는 DNS 레코드를 도메인 등록 업체에 추가:
   - CNAME: `www` → `cname.vercel-dns.com`
   - 또는 A 레코드 (Vercel에서 제공하는 IP)

#### 4단계: 빌드 설정 (자동, 수정 불필요)

```bash
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

#### 장점
- ✅ 무료 플랜 제공
- ✅ 자동 HTTPS
- ✅ 자동 배포 (Git push 시)
- ✅ CDN 자동 설정
- ✅ Next.js 최적화

---

### 방법 2: 자체 서버 배포 (VPS/호스팅)

자체 서버가 있는 경우 다음 절차를 따르세요.

#### 1단계: 서버 준비

- Node.js 20.x 이상 설치
- PM2 설치 (프로세스 관리용)

#### 2단계: 빌드

**로컬에서 빌드** (권장):
```bash
# 운영용 빌드
npm run build

# .next 폴더와 필요한 파일들을 서버로 업로드
```

**또는 서버에서 빌드**:
```bash
# 서버에 코드 업로드 후
npm install
npm run build
```

#### 3단계: 서버 설정

**PM2로 실행**:
```bash
# PM2 설치 (처음 한 번만)
npm install -g pm2

# 애플리케이션 실행
pm2 start npm --name "nowentory-client" -- start

# 서버 재시작 시 자동 실행 설정
pm2 save
pm2 startup
```

**또는 systemd로 실행**:
```bash
# /etc/systemd/system/nowentory-client.service 파일 생성
sudo nano /etc/systemd/system/nowentory-client.service
```

```ini
[Unit]
Description=Nowentory Client Next.js App
After=network.target

[Service]
Type=simple
User=your-username
WorkingDirectory=/path/to/your/app
ExecStart=/usr/bin/npm start
Restart=always
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

```bash
# 서비스 시작
sudo systemctl start nowentory-client
sudo systemctl enable nowentory-client
```

#### 4단계: Nginx 리버스 프록시 설정

```nginx
# /etc/nginx/sites-available/cochan.co.kr
server {
    listen 80;
    server_name www.cochan.co.kr cochan.co.kr;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# 설정 활성화
sudo ln -s /etc/nginx/sites-available/cochan.co.kr /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 5단계: SSL 인증서 설치 (Let's Encrypt)

```bash
# Certbot 설치
sudo apt install certbot python3-certbot-nginx

# SSL 인증서 발급
sudo certbot --nginx -d www.cochan.co.kr -d cochan.co.kr

# 자동 갱신 설정 (이미 자동 설정됨)
sudo certbot renew --dry-run
```

#### 6단계: 방화벽 설정

```bash
# UFW 설정
sudo ufw allow 'Nginx Full'
sudo ufw allow ssh
sudo ufw enable
```

---

### 방법 3: Docker를 사용한 배포

#### 1단계: Dockerfile 생성

프로젝트 루트에 `Dockerfile` 생성:

```dockerfile
# Dockerfile
FROM node:20-alpine AS base

# 의존성 설치
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# 빌드
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# 실행
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

#### 2단계: 빌드 및 실행

```bash
# Docker 이미지 빌드
docker build -t nowentory-client .

# 컨테이너 실행
docker run -p 3000:3000 --name nowentory-client nowentory-client

# 또는 docker-compose 사용
docker-compose up -d
```

---

## 📋 체크리스트

### 배포 전 확인사항

- [ ] API URL이 올바른지 확인 (`NEXT_PUBLIC_API_BASE_URL`)
- [ ] 환경변수 설정 확인
- [ ] 빌드 성공 여부 확인 (`npm run build`)
- [ ] 로컬에서 `npm run start`로 테스트

### 배포 후 확인사항

- [ ] `https://www.cochan.co.kr` 접속 가능 여부
- [ ] API 연결 정상 작동 확인
- [ ] 로그인 기능 테스트
- [ ] 재고 현황 페이지 정상 작동 확인

---

## 🔧 환경변수 설정

### Vercel
프로젝트 Settings → Environment Variables에서 설정

### 자체 서버
`.env.production` 파일 생성 또는 환경변수로 설정:
```bash
NEXT_PUBLIC_API_BASE_URL=https://api.nowentory.com/api/v1
NODE_ENV=production
```

---

## 🐛 트러블슈팅

### 배포 후 API 연결 실패
- API 서버 CORS 설정 확인
- `NEXT_PUBLIC_API_BASE_URL` 환경변수 확인
- 브라우저 콘솔에서 실제 요청 URL 확인

### 도메인 연결 안 됨
- DNS 설정이 올바른지 확인 (최대 48시간 소요)
- `dig www.cochan.co.kr` 또는 `nslookup www.cochan.co.kr`로 확인

### 502 Bad Gateway
- 서버에서 애플리케이션이 실행 중인지 확인
- Nginx 설정 확인
- 포트 충돌 확인

---

## 📞 추가 도움이 필요하면

- Vercel 문서: https://vercel.com/docs
- Next.js 배포: https://nextjs.org/docs/deployment
- Nginx 설정: https://nginx.org/en/docs/


