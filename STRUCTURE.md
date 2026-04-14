my-app/
├── middleware.ts                     ← bảo vệ route: chặn chưa đăng nhập, kiểm tra role admin
│
├── app/
│   ├── layout.tsx                    ← wrap AuthProvider ở đây
│   ├── page.tsx                      ← trang chủ / redirect
│   ├── login/
│   │   └── page.tsx
│   ├── register/
│   │   └── page.tsx
│   ├── chat/
│   │   └── page.tsx
│   └── admin/                        ← chỉ role ADMIN mới vào được (chặn ở middleware)
│       ├── layout.tsx                ← layout riêng cho admin
│       ├── page.tsx                  ← dashboard tổng quan
│       ├── users/
│       │   └── page.tsx              ← danh sách user, khoá/mở tài khoản
│       └── chats/
│           └── page.tsx              ← xem lịch sử chat toàn bộ user
│
├── components/
│   ├── ui/                           ← primitives dùng chung: Button, Input, Modal, Badge
│   ├── layout/                       ← Header, Sidebar
│   ├── chat/                         ← ChatWindow, ChatInput, MessageBubble
│   ├── analysis/                     ← AnalysisResultCard, PatientInfoPanel
│   └── admin/                        ← UserTable, ChatHistoryTable (dùng trong app/admin/)
│
├── contexts/
│   └── AuthContext.tsx               ← global auth state: user (kèm role), login, logout
│
├── lib/
│   ├── auth.ts                       ← localStorage: token, user
│   ├── api.ts                        ← fetchWithAuth helper (low-level, không dùng trực tiếp ở component)
│   ├── chatUtils.ts
│   ├── services/                     ← business logic, gọi repository, không biết UI
│   │   ├── auth.service.ts           ← login, register, getCurrentUser
│   │   ├── chat.service.ts           ← tạo chat, xoá chat, lấy danh sách
│   │   ├── message.service.ts        ← gửi tin, stream SSE, xoá tin
│   │   ├── user.service.ts           ← lấy user, cập nhật profile
│   │   └── analysis.service.ts      ← gọi DR model, ocular model
│   └── repositories/                 ← chỉ gọi API, không có logic
│       ├── auth.repository.ts        ← POST /auth/login, /auth/register
│       ├── chat.repository.ts        ← CRUD /chats
│       ├── message.repository.ts     ← CRUD /messages
│       └── user.repository.ts        ← GET /users/me, /users/:id
│
└── types/
    ├── user.types.ts                 ← User, Role enum (ADMIN | USER)
    ├── chat.types.ts                 ← Chat, Message, Attachment
    ├── api.types.ts                  ← LoginRequest/Response, RegisterRequest, ...
    └── sse.types.ts                  ← ChatbotSSEEvent, DrResult, OcularResult
