# 백엔드 API 구현 명세서

## 📌 개요

프론트엔드 개발이 완료되었습니다. 백엔드 팀에서는 **아래 명세에 맞춰 API를 구현**해주시기 바랍니다.

**개발 환경:**
- 백엔드 서버: AWS EC2 `13.209.225.10` (포트 확인 필요)
- 프론트엔드: 로컬 개발 서버 `http://localhost:5173`에서 테스트 예정
- 인증: 불필요 (별도 인증 없이 API 호출 가능해야 함)

**⚠️ 중요: 백엔드 API가 완전히 구현되지 않은 상태이므로, 이 문서를 참고하여 구현해주세요.**

---

## 🚀 1. 백엔드에서 먼저 해야 할 작업

### 1-1. 서버 URL 및 포트 확인

```
✅ TODO: 백엔드 정확한 접속 정보 알려주세요

현재 IP: 13.209.225.10
포트: ???

전체 URL 예시:
  - http://13.209.225.10:8080 (포트 8080?)
  - http://13.209.225.10:80 (포트 80?)
  - http://13.209.225.10 (포트 없이?)

테스트용 엔드포인트 하나 만들어서 확인:
  GET http://13.209.225.10:???/api/v1/health
  응답: { "status": "ok" }
```

### 1-2. CORS 설정 (필수!) 🔥

**프론트엔드 로컬에서 백엔드 API를 호출하려면 CORS 설정이 반드시 필요합니다.**

#### Spring Boot 사용 시:
```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(
                    "http://localhost:5173",      // Vite 개발 서버
                    "http://localhost:5174",      // Vite 개발 서버 (포트 다를 경우)
                    "http://127.0.0.1:5173"       // 127.0.0.1 주소
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(false)          // 인증 사용 안함
                .maxAge(3600);
    }
}
```

#### Express (Node.js) 사용 시:
```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5173'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
  credentials: false
}));
```

#### Django 사용 시:
```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
]

CORS_ALLOW_METHODS = [
    'DELETE',
    'GET',
    'OPTIONS',
    'PATCH',
    'POST',
    'PUT',
]
```

**또는 개발 중에는 모든 Origin 허용:**
```java
.allowedOrigins("*")  // 모든 Origin 허용 (개발용)
```

### 1-3. AWS 보안 그룹 설정

```
✅ TODO: AWS EC2 보안 그룹 확인

인바운드 규칙에 다음이 열려있어야 합니다:
  - HTTP (포트 80 또는 8080)
  - 소스: 0.0.0.0/0 (모든 IP 허용) 또는 특정 IP만
```

### 1-4. API Base Path

```
모든 API는 다음 경로 아래에 구현:
  /api/v1

예시:
  GET http://13.209.225.10:8080/api/v1/dashboard/metrics
  GET http://13.209.225.10:8080/api/v1/billings
```

---

## 📡 2. 구현해야 할 API 목록 (총 8개)

### 2-1. 대시보드 메트릭 조회 ⭐ 최우선

이 API를 가장 먼저 구현해서 연동 테스트에 사용하세요.

```
Method: GET
Path: /api/v1/dashboard/metrics
인증: 불필요
```

#### 요청 예시
```http
GET http://13.209.225.10:8080/api/v1/dashboard/metrics HTTP/1.1
Content-Type: application/json
```

#### 반드시 이 형식으로 응답해야 합니다
```json
{
  "status": "success",
  "data": {
    "totalMembers": 15847,        // 총 회원 수 (number 타입)
    "monthlyBillSent": 2341,      // 이번 달 발송 개수 (number 타입)
    "smsConversion": 89           // SMS 전환 개수 (number 타입)
  }
}
```

#### ⚠️ 주의사항
- **필드명은 정확히 camelCase로**: `totalMembers`, `monthlyBillSent`, `smsConversion`
- **status 필드는 필수**: `"success"` 문자열
- **data 안에 실제 데이터**: 객체로 감싸져야 함
- **모든 숫자는 number 타입**: 문자열 아님 (예: `15847` ⭕, `"15847"` ❌)

#### 테스트용 더미 데이터
실제 데이터가 없다면 아래 값으로 임시 응답:
```json
{
  "status": "success",
  "data": {
    "totalMembers": 100,
    "monthlyBillSent": 50,
    "smsConversion": 5
  }
}
```

---

### 2-2. 청구서 목록 조회 (검색 + 페이지네이션)

```
Method: GET
Path: /api/v1/billings
인증: 불필요
```

#### 요청 파라미터 (Query String으로 전달)

| 파라미터 | 타입 | 필수 여부 | 설명 | 예시 값 |
|---------|------|----------|------|---------|
| year | number | ✅ **필수** | 조회 년도 | `2024` |
| month | number | ✅ **필수** | 조회 월 (1~12) | `1` |
| keyword | string | ❌ 선택 | 검색어 (이름 또는 이메일에서 검색) | `"김무너"` |
| sendStatus | string | ❌ 선택 | 발송 상태 필터 | `"COMPLETED"` |
| page | number | ❌ 선택 | 페이지 번호 (**0부터 시작**) | `0` |
| size | number | ❌ 선택 | 페이지당 개수 (기본 10, 최대 100) | `10` |

**발송 상태 (sendStatus) 값:**
- `COMPLETED`: 발송 성공
- `FAILED`: 발송 실패
- `SEND_PENDING`: 발송 대기 중
- `IN_QUIET_HOUR`: 야간 시간대 대기

#### 요청 예시
```http
GET http://13.209.225.10:8080/api/v1/billings?year=2024&month=1&keyword=김무너&sendStatus=COMPLETED&page=0&size=10 HTTP/1.1
Content-Type: application/json
```

#### 반드시 이 형식으로 응답해야 합니다
```json
{
  "totalCount": 156,              // 전체 청구서 개수 (number)
  "totalPages": 16,               // 전체 페이지 수 (number)
  "currentPage": 0,               // 현재 페이지 번호 (number, 0부터 시작)
  "items": [
    {
      "billingId": 1001,                        // 청구서 ID (number)
      "publicInfoId": "PUB-001",                // 공개 정보 ID (string)
      "userName": "김무너",                      // 사용자 이름 (string)
      "userEmail": "muner@uplus.co.kr",         // 사용자 이메일 (string)
      "billingDate": "2024-01-15T10:30:00Z",    // 발송 날짜 (ISO 8601 형식)
      "sendStatus": "COMPLETED",                 // 발송 상태 (string)
      "totalAmount": 125000,                     // 총 청구 금액 (number, 원 단위)
      "billingMonth": "2024-01"                  // 청구 월 (YYYY-MM 형식)
    },
    {
      "billingId": 1002,
      "publicInfoId": "PUB-002",
      "userName": "이무너",
      "userEmail": "lee@uplus.co.kr",
      "billingDate": "2024-01-15T10:35:00Z",
      "sendStatus": "FAILED",
      "totalAmount": 98000,
      "billingMonth": "2024-01"
    }
  ]
}
```

#### ⚠️ 주의사항
- **page는 0부터 시작**: 첫 페이지는 `page=0`, 두 번째 페이지는 `page=1`
- **날짜는 ISO 8601 형식**: `"2024-01-15T10:30:00Z"` (UTC 타임존)
- **sendStatus 값은 정확히 일치해야 함**: 대소문자 구분
- **keyword 검색**: userName 또는 userEmail에서 부분 일치 검색 (LIKE 검색)
- **필터링 조합**: year, month는 필수, 나머지는 조합 가능

#### 테스트용 더미 데이터
```json
{
  "totalCount": 2,
  "totalPages": 1,
  "currentPage": 0,
  "items": [
    {
      "billingId": 1,
      "publicInfoId": "PUB-001",
      "userName": "테스트유저",
      "userEmail": "test@example.com",
      "billingDate": "2024-01-15T10:00:00Z",
      "sendStatus": "COMPLETED",
      "totalAmount": 100000,
      "billingMonth": "2024-01"
    }
  ]
}
```

---

### 2-3. 청구서 상세 조회 (HTML 미리보기)

```
Method: GET
Path: /api/v1/billings/{billingId}/preview
인증: 불필요
```

#### URL Path Parameter
- `{billingId}`: 청구서 ID (number)

#### 요청 예시
```http
GET http://13.209.225.10:8080/api/v1/billings/1001/preview HTTP/1.1
Content-Type: application/json
```

#### 반드시 이 형식으로 응답해야 합니다
```json
{
  "billingId": 1001,                            // 청구서 ID (number)
  "userName": "김무너",                          // 사용자 이름 (string)
  "userEmail": "mo***@uplus.co.kr",             // 마스킹된 이메일 (string)
  "billingMonth": "2024-01",                     // 청구 월 YYYY-MM (string)
  "sendStatus": "COMPLETED",                     // 발송 상태 (string)
  "htmlSubject": "2024년 1월 청구서 안내",        // 이메일 제목 (string)
  "htmlContent": "<html><body><h1>청구서</h1><p>내용...</p></body></html>"  // HTML 문자열
}
```

#### ⚠️ 주의사항
- **htmlContent는 HTML 문자열**: 완전한 HTML 마크업 -template에 있는 billing-notificaion-body, subject
- **이메일 마스킹**: 중간 부분을 `***`로 처리 (예: `mo***@uplus.co.kr`)
- **존재하지 않는 billingId**: 404 에러 반환

#### 테스트용 더미 데이터
```json
{
  "billingId": 1,
  "userName": "테스트유저",
  "userEmail": "te***@example.com",
  "billingMonth": "2024-01",
  "sendStatus": "COMPLETED",
  "htmlSubject": "[LG유플러스] 2024년 1월 청구서",
  "htmlContent": "<html><body><h1>청구서</h1><p>총 금액: 100,000원</p></body></html>"
}
```

---

### 2-4. 청구서 강제 발송 (재발송)

```
Method: POST
Path: /api/v1/billings/{billingId}/resend
인증: 불필요
```

#### URL Path Parameter
- `{billingId}`: 청구서 ID (number)

#### 요청 Body
```json
{
  "reason": "고객 요청으로 인한 재발송"
}
```

#### 요청 예시
```http
POST http://13.209.225.10:8080/api/v1/billings/1001/resend HTTP/1.1
Content-Type: application/json

{
  "reason": "고객 요청으로 인한 재발송"
}
```

#### 반드시 이 형식으로 응답해야 합니다
```json
{
  "success": true,                              // 성공 여부 (boolean)
  "message": "발송 요청이 완료되었습니다.",       // 응답 메시지 (string)
  "billingId": 1001,                            // 청구서 ID (number)
  "requestedAt": "2024-01-15T10:30:00Z"         // 요청 시각 (ISO 8601)
}
```

#### ⚠️ 주의사항
- **비동기 처리 권장**: 즉시 이메일 발송하지 않고 큐에 넣고 성공 응답
- **reason 필드**: 재발송 이유를 로그로 기록
- **실패 시**: success: false, message에 실패 이유 포함

---

### 2-5. 이메일 발송 실패 내역 조회

```
Method: GET
Path: /api/v1/emailFailLogs
인증: 불필요
```

#### 요청 파라미터 (Query String)
| 파라미터 | 타입 | 필수 | 설명 | 예시 |
|---------|------|------|------|------|
| page | number | ❌ 선택 | 페이지 번호 (0부터 시작) | `0` |
| size | number | ❌ 선택 | 페이지당 개수 (기본 20) | `20` |

#### 요청 예시
```http
GET http://13.209.225.10:8080/api/v1/emailFailLogs?page=0&size=20 HTTP/1.1
Content-Type: application/json
```

#### 반드시 이 형식으로 응답해야 합니다
```json
{
  "totalCount": 45,                 // 전체 실패 내역 개수 (number)
  "items": [
    {
      "id": 1,                                  // 실패 로그 ID (number)
      "name": "김무너",                          // 사용자 이름 (string)
      "phoneNumber": "010-****-5678",           // 마스킹된 전화번호 (string)
      "status": "PENDING"                        // 상태 (string, 현재는 PENDING만)
    },
    {
      "id": 2,
      "name": "이무너",
      "phoneNumber": "010-****-1234",
      "status": "PENDING"
    }
  ]
}
```

#### ⚠️ 주의사항
- **PENDING 상태만 조회**: SMS 발송 전 대기 중인 내역만
- **전화번호 마스킹**: 중간 4자리를 `****`로 처리 (예: `010-****-5678`)
- **페이지네이션**: page는 0부터 시작

---

### 2-6. SMS 일괄 발송

```
Method: POST
Path: /api/v1/emailFailLogs/batch-sms
인증: 불필요
```

#### 요청 Body
```json
{}
```
**⚠️ 주의: Request Body는 빈 객체**

#### 요청 예시
```http
POST http://13.209.225.10:8080/api/v1/emailFailLogs/batch-sms HTTP/1.1
Content-Type: application/json

{}
```

#### 반드시 이 형식으로 응답해야 합니다
```json
{
  "successCount": 42,        // 발송 성공 건수 (number)
  "failedCount": 0,          // 발송 실패 건수 (number)
  "totalProcessed": 42       // 총 처리 건수 (number)
}
```

#### ⚠️ 주의사항
- **PENDING 상태인 모든 내역 일괄 처리**
- **발송 후 상태 변경**: PENDING → SUCCESS
- **비동기 처리 권장**: SMS 발송은 큐에 넣고 즉시 응답
- **successCount + failedCount = totalProcessed**

---

### 2-7. 유저 검색 (Admin) - 선택적

이 API는 필수가 아닙니다. 유저 검색 기능이 필요한 경우에만 구현하세요.

```
Method: GET
Path: /api/admin/users/search
인증: 불필요
```

#### 요청 파라미터 (Query String)
| 파라미터 | 타입 | 필수 | 설명 | 예시 |
|---------|------|------|------|------|
| keyword | string | ❌ 선택 | 검색어 (이름 또는 이메일) | `"김무너"` |
| targetMonth | string | ❌ 선택 | 대상 월 (YYYY-MM) | `"2024-01"` |

#### 요청 예시
```http
GET http://13.209.225.10:8080/api/admin/users/search?keyword=김무너&targetMonth=2024-01 HTTP/1.1
Content-Type: application/json
```

#### 반드시 이 형식으로 응답해야 합니다
```json
[
  {
    "userId": "user123",                      // 유저 ID (string)
    "userName": "김무너",                      // 유저 이름 (string)
    "userEmail": "muner@uplus.co.kr",         // 유저 이메일 (string)
    "sendStatus": "COMPLETED"                  // 발송 상태 (string)
  },
  {
    "userId": "user456",
    "userName": "김무너2",
    "userEmail": "muner2@uplus.co.kr",
    "sendStatus": "PENDING"
  }
]
```

#### ⚠️ 주의사항
- **응답은 배열**: 객체가 아닌 배열로 반환
- **검색 조건**: keyword와 targetMonth 조합 가능

---

### 2-8. 강제 발송 (Admin) - 선택적

이 API는 필수가 아닙니다. 관리자 강제 발송 기능이 필요한 경우에만 구현하세요.

```
Method: POST
Path: /api/admin/billing/force-send
인증: 불필요
```

#### 요청 Body
```json
{
  "userId": "user123",
  "targetMonth": "2024-01"
}
```

#### 요청 예시
```http
POST http://13.209.225.10:8080/api/admin/billing/force-send HTTP/1.1
Content-Type: application/json

{
  "userId": "user123",
  "targetMonth": "2024-01"
}
```

#### 반드시 이 형식으로 응답해야 합니다
```json
{
  "success": true,
  "message": "강제 발송 요청이 완료되었습니다."
}
```

또는 **HTTP 204 No Content** 응답도 가능합니다.



---

## 🚨 3. 에러 응답 형식 (통일 필요)

모든 API에서 에러 발생 시 아래 형식으로 통일해주세요.

### 표준 에러 응답 구조
```json
{
  "status": "error",
  "message": "에러 메시지 내용 (한글로)",
  "code": "ERROR_CODE",
  "details": {}  // 선택적, 추가 정보
}
```

### HTTP 상태 코드별 예시

#### 400 Bad Request (잘못된 요청)
```json
{
  "status": "error",
  "message": "필수 파라미터 'year'가 누락되었습니다.",
  "code": "MISSING_PARAMETER"
}
```

#### 404 Not Found (리소스 없음)
```json
{
  "status": "error",
  "message": "청구서를 찾을 수 없습니다. (ID: 9999)",
  "code": "BILLING_NOT_FOUND"
}
```

#### 500 Internal Server Error (서버 오류)
```json
{
  "status": "error",
  "message": "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
  "code": "INTERNAL_SERVER_ERROR"
}
```

### ⚠️ 주의사항
- **에러 메시지는 한글로**: 사용자에게 보여질 수 있음
- **HTTP 상태 코드와 일치**: 400대, 500대 에러 코드 적절히 사용
- **details는 선택적**: 추가 디버깅 정보가 있을 때만 포함

---

## 🔍 4. 테스트 방법

### 4-1. Postman으로 먼저 테스트하세요

API 구현 후 Postman으로 테스트:

```
✅ Step 1: Health Check (선택)
GET http://13.209.225.10:8080/api/v1/health
응답: { "status": "ok" }

✅ Step 2: Dashboard Metrics (최우선!)
GET http://13.209.225.10:8080/api/v1/dashboard/metrics
응답 확인: status, data 구조

✅ Step 3: Billings 목록
GET http://13.209.225.10:8080/api/v1/billings?year=2024&month=1&page=0&size=10
응답 확인: totalCount, items 배열

✅ Step 4: Billing 상세
GET http://13.209.225.10:8080/api/v1/billings/1/preview
응답 확인: htmlContent

✅ Step 5: Email Fail Logs
GET http://13.209.225.10:8080/api/v1/emailFailLogs?page=0&size=20
응답 확인: totalCount, items
```

### 4-2. CORS 테스트

브라우저 콘솔에서 테스트:

```javascript
// 브라우저 개발자 도구 > Console에서 실행
fetch('http://13.209.225.10:8080/api/v1/dashboard/metrics')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error('CORS 에러:', err));
```

**CORS 에러가 나면**: 백엔드에서 CORS 설정 확인 필요

### 4-3. 프론트엔드 로컬 연동 테스트

프론트엔드 팀에서 진행:

1. `.env` 파일에 백엔드 URL 설정
2. `npm run dev`로 개발 서버 실행
3. 브라우저에서 `http://localhost:5173` 접속
4. Network 탭에서 API 호출 확인

---

## 📝 5. 백엔드 팀 체크리스트

### ✅ 구현 전 체크리스트

```
□ 백엔드 정확한 URL 확인 (IP + 포트)
  - http://13.209.225.10:____ (포트번호?)

□ CORS 설정 추가
  - http://localhost:5173 허용
  - 또는 개발 중에는 모든 Origin (*) 허용

□ AWS 보안 그룹 확인
  - HTTP 포트(80 또는 8080) 인바운드 규칙 열려있는지

□ 테스트용 더미 데이터 준비
  - DB에 샘플 청구서, 사용자, 실패 로그 데이터
```

### ✅ API 구현 우선순위

```
1순위 (필수):
  □ GET /api/v1/dashboard/metrics
  □ GET /api/v1/billings
  □ GET /api/v1/billings/{id}/preview
  □ CORS 설정

2순위 (중요):
  □ POST /api/v1/billings/{id}/resend
  □ GET /api/v1/emailFailLogs
  □ POST /api/v1/emailFailLogs/batch-sms

3순위 (선택):
  □ GET /api/admin/users/search
  □ POST /api/admin/billing/force-send
```

### ✅ 구현 후 체크리스트

```
□ Postman으로 모든 API 테스트 완료
□ 응답 형식이 명세와 정확히 일치
□ 에러 응답이 통일된 형식으로 반환
□ CORS 에러 없음 (브라우저에서 테스트)
□ 더미 데이터로 정상 동작 확인
□ 프론트엔드 팀에게 URL 및 포트 전달
```

---

## 💬 6. 프론트엔드 팀에게 알려줘야 할 정보

API 구현이 완료되면 아래 정보를 프론트엔드 팀에게 전달해주세요:

```
✅ 백엔드 완료 알림

1. 백엔드 URL:
   http://13.209.225.10:____ (정확한 포트 포함)

2. CORS 설정 완료:
   http://localhost:5173 허용 완료

3. 구현 완료된 API:
   ✅ GET /api/v1/dashboard/metrics
   ✅ GET /api/v1/billings
   ✅ GET /api/v1/billings/{id}/preview
   ✅ POST /api/v1/billings/{id}/resend
   ✅ GET /api/v1/emailFailLogs
   ✅ POST /api/v1/emailFailLogs/batch-sms
   (나머지는 구현 여부 체크)

4. 테스트 가능 여부:
   □ Postman 테스트 완료
   □ 더미 데이터 준비 완료
   □ 프론트 연동 테스트 가능

5. 주의사항:
   - 실제 데이터 없으면 더미 데이터로 응답 중
   - 비동기 처리 API는 큐에 등록만 하고 즉시 응답
   - 기타...
```

---

## 🔧 7. 자주 발생하는 문제 해결

### 문제 1: CORS 에러
```
증상: 브라우저에서 "CORS policy" 에러
해결: 백엔드 CORS 설정에 http://localhost:5173 추가
```

### 문제 2: Connection Refused
```
증상: 연결 거부됨
해결: 
  1. AWS 보안 그룹에서 포트 열기
  2. 백엔드 서버 실행 중인지 확인
```

### 문제 3: 404 Not Found
```
증상: API 경로를 찾을 수 없음
해결: 
  1. 엔드포인트 경로 확인 (/api/v1/...)
  2. Controller 매핑 경로 확인
```

### 문제 4: 응답 형식 불일치
```
증상: 프론트에서 데이터 파싱 에러
해결:
  1. 필드명 camelCase 확인
  2. 타입 확인 (number vs string)
  3. 날짜 ISO 8601 형식 확인
```

---

## 📞 문의사항

백엔드 개발 중 질문이 있으면 프론트엔드 팀에게 연락 주세요!

이 문서대로 구현하시면 프론트엔드 연동이 바로 가능합니다.

감사합니다! 🙏
