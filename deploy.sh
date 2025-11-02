#!/bin/bash

# 배포 스크립트
# 사용법: ./deploy.sh [production|dev]

ENV=${1:-production}

echo "🚀 배포 시작: $ENV 환경"

# 1. 의존성 설치
echo "📦 의존성 설치 중..."
npm install

# 2. 빌드
if [ "$ENV" = "production" ]; then
    echo "🏗️  운영 환경 빌드 중..."
    npm run build
else
    echo "🏗️  개발 환경 빌드 중..."
    npm run build:dev
fi

# 3. 빌드 확인
if [ $? -eq 0 ]; then
    echo "✅ 빌드 성공!"
    echo ""
    echo "다음 단계:"
    echo "1. .next 폴더를 서버로 업로드"
    echo "2. 서버에서 npm install --production 실행"
    echo "3. npm start 또는 PM2로 실행"
else
    echo "❌ 빌드 실패!"
    exit 1
fi


