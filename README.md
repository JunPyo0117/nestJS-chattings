# 💬 실시간 채팅 애플리케이션

NestJS와 Socket.IO를 활용한 실시간 채팅 애플리케이션입니다.

## 📋 목차

- [기술 스택](#기술-스택)
- [주요 기능](#주요-기능)
- [프로젝트 구조](#프로젝트-구조)
- [시작하기](#시작하기)
- [환경 변수 설정](#환경-변수-설정)
- [Socket.IO 이벤트](#socketio-이벤트)
- [API 구조](#api-구조)

---

## 🛠 기술 스택

### Backend
- **NestJS** - Node.js 프레임워크
- **Socket.IO** - 실시간 양방향 통신
- **MongoDB** - 데이터베이스
- **Mongoose** - MongoDB ODM
- **TypeScript** - 타입 안정성

### Frontend
- **Handlebars (HBS)** - 템플릿 엔진
- **Socket.IO Client** - 클라이언트 WebSocket 라이브러리

---

## ✨ 주요 기능

- ✅ 실시간 채팅 메시지 전송 및 수신
- ✅ 사용자 연결/해제 알림
- ✅ 중복 사용자명 자동 처리
- ✅ 채팅 메시지 DB 저장
- ✅ 사용자 정보 관리

---

## 📁 프로젝트 구조

```
chattings/
├── src/
│   ├── chats/                    # 채팅 모듈
│   │   ├── chats.gateway.ts     # WebSocket Gateway
│   │   ├── chats.module.ts      # 채팅 모듈 설정
│   │   └── models/              # 데이터 모델
│   │       ├── chattings.model.ts
│   │       └── sockets.model.ts
│   ├── app.module.ts            # 루트 모듈
│   └── main.ts                  # 애플리케이션 진입점
├── public/                      # 정적 파일
│   ├── js/
│   │   └── scripts.js          # 클라이언트 Socket.IO 코드
│   └── css/
│       └── styles.css
├── views/                       # 템플릿 파일
│   └── index.hbs
└── package.json
```

---

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
MONGODB_URI=mongodb://localhost:27017/chattings
PORT=8000
MODE=dev
```

### 3. 애플리케이션 실행

```bash
# 개발 모드 (watch mode)
npm run start:dev

# 프로덕션 모드
npm run start:prod

# 일반 모드
npm run start
```

### 4. 접속

브라우저에서 `http://localhost:8000` 접속

---

## ⚙️ 환경 변수 설정

| 변수명 | 설명 | 기본값 | 필수 |
|--------|------|--------|------|
| `MONGODB_URI` | MongoDB 연결 URI | - | ✅ |
| `PORT` | 서버 포트 | `8000` | ❌ |
| `MODE` | 실행 모드 (`dev` / `prod`) | - | ❌ |

**예시:**
```env
MONGODB_URI=mongodb://localhost:27017/chattings
PORT=8000
MODE=dev
```

---

## 📡 Socket.IO 이벤트

### 클라이언트 → 서버

#### `new_user`
사용자 등록

```javascript
socket.emit('new_user', username, (data) => {
  // data: 최종 사용자명 (중복 시 수정됨)
});
```

#### `submit_chat`
채팅 메시지 전송

```javascript
socket.emit('submit_chat', message);
```

### 서버 → 클라이언트

#### `user_connected`
새 사용자 연결 알림

```javascript
socket.on('user_connected', (username) => {
  // username: 연결된 사용자명
});
```

#### `new_chat`
새 채팅 메시지 수신

```javascript
socket.on('new_chat', (data) => {
  // data: { chat: "메시지", username: "사용자명" }
});
```

#### `user_disconnected`
사용자 연결 해제 알림

```javascript
socket.on('user_disconnected', (username) => {
  // username: 연결 해제된 사용자명
});
```

---

## 🗄 API 구조

### WebSocket Gateway

**네임스페이스:** `/chattings`

**주요 메서드:**
- `handleConnection()` - 클라이언트 연결 처리
- `handleDisconnect()` - 클라이언트 연결 해제 처리
- `handleNewUser()` - 사용자 등록 처리
- `handleSubmitChat()` - 채팅 메시지 처리

### 데이터 모델

#### Socket (사용자 정보)
```typescript
{
  id: string;        // 소켓 ID (고유값)
  username: string;   // 사용자명
  createdAt: Date;   // 생성 시간
  updatedAt: Date;   // 수정 시간
}
```

#### Chatting (채팅 메시지)
```typescript
{
  user: {
    _id: ObjectId;    // Socket 참조
    id: string;       // 소켓 ID
    username: string; // 사용자명
  };
  chat: string;       // 채팅 메시지
  createdAt: Date;    // 생성 시간
  updatedAt: Date;    // 수정 시간
}
```

---

## 📝 스크립트

```bash
# 개발 모드 실행
npm run start:dev

# 프로덕션 빌드
npm run build

# 프로덕션 실행
npm run start:prod

# 코드 포맷팅
npm run format

# 린트 검사 및 수정
npm run lint

# 테스트 실행
npm run test

# 테스트 커버리지
npm run test:cov

# E2E 테스트
npm run test:e2e
```

---

## 📚 참고 자료

- [NestJS 공식 문서](https://docs.nestjs.com)
- [Socket.IO 공식 문서](https://socket.io/docs/v4)
- [Mongoose 공식 문서](https://mongoosejs.com/docs)

---

## 📄 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.
