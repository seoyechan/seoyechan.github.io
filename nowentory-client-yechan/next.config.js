/** @type {import('next').NextConfig} */
const nextConfig = {
  // SSR을 위한 설정
  output: 'standalone', // Docker나 서버 배포용
  
  // 이미지 최적화 설정
  images: {
    domains: ['localhost'],
  },
  
  // 환경 변수 설정
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
}

module.exports = nextConfig