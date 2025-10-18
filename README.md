# Stock Trend App

React와 FastAPI를 사용한 주식 트렌드 분석 애플리케이션입니다.

## 기능

- 사용자 인증 (회원가입/로그인)
- 주식 검색 및 시세 조회
- 포트폴리오 관리
- 주식 뉴스 조회
- 실시간 주식 데이터 분석

## 기술 스택

### 프론트엔드
- React 18
- TypeScript
- Tailwind CSS
- Vite
- Axios

### 백엔드
- FastAPI
- SQLAlchemy
- PostgreSQL
- JWT 인증
- yfinance (주식 데이터)

## 설치 및 실행

### 방법 1: Docker 사용 (권장)

1. Docker와 Docker Compose 설치
2. 프로젝트 클론
3. Docker Compose로 실행:

```bash
docker-compose up --build
```

### 방법 2: 로컬 개발 환경

#### 백엔드 설정

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

#### 프론트엔드 설정

```bash
npm install
npm run dev
```

## API 엔드포인트

### 인증
- `POST /api/auth/register` - 회원가입
- `POST /api/auth/login` - 로그인

### 주식
- `GET /api/stocks/search` - 주식 검색
- `GET /api/stocks/{symbol}/quote` - 주식 현재가 조회
- `GET /api/stocks/{symbol}/history` - 주식 히스토리 조회

### 포트폴리오
- `GET /api/portfolio` - 포트폴리오 조회
- `POST /api/portfolio` - 포트폴리오에 주식 추가
- `DELETE /api/portfolio/{id}` - 포트폴리오에서 주식 제거

### 뉴스
- `GET /api/news` - 뉴스 조회

### 대시보드
- `GET /api/dashboard` - 대시보드 데이터 조회

## 환경 변수

백엔드 `.env` 파일 생성:

```env
DATABASE_URL=sqlite:///./stock_trend.db
SECRET_KEY=your-super-secret-key
```

## 개발

프로젝트는 다음 구조로 구성되어 있습니다:

```
├── backend/           # FastAPI 백엔드
│   ├── main.py       # FastAPI 앱
│   ├── models.py     # 데이터베이스 모델
│   ├── schemas.py    # Pydantic 스키마
│   ├── auth.py       # 인증 로직
│   └── services.py   # 비즈니스 로직
├── src/              # React 프론트엔드
│   ├── components/   # React 컴포넌트
│   ├── hooks/        # 커스텀 훅
│   └── services/     # API 서비스
└── docker-compose.yml
```

## 라이선스

MIT License