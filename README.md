# Express TypeScript Template

Template dự án Express.js với TypeScript, MongoDB và các best practices cho việc phát triển REST API.

## 📋 Mục lục

- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Thư viện sử dụng](#thư-viện-sử-dụng)
- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Cài đặt](#cài-đặt)
- [Cấu hình](#cấu-hình)
- [Chạy ứng dụng](#chạy-ứng-dụng)
- [Chi tiết các thư mục](#chi-tiết-các-thư-mục)
- [API Endpoints](#api-endpoints)
- [Error Handling](#error-handling)

## 📁 Cấu trúc thư mục

```
express-typescript-template/
├── src/
│   ├── config/
│   │   └── index.ts           # Cấu hình ứng dụng
│   ├── controllers/
│   │   └── health.controller.ts   # Controller xử lý logic
│   ├── db/
│   │   └── Database.ts        # Kết nối MongoDB
│   ├── middlewares/
│   │   ├── error.middleware.ts    # Xử lý lỗi
│   │   └── notFound.middleware.ts # Xử lý 404
│   ├── models/
│   │   └── (Mongoose models)  # Định nghĩa schema
│   ├── routes/
│   │   ├── index.ts           # Route chính
│   │   └── health.routes.ts   # Route con
│   ├── types/
│   │   └── index.ts           # TypeScript types/interfaces
│   ├── utils/
│   │   └── logger.ts          # Utility functions
│   ├── app.ts                 # Khởi tạo Express app
│   └── server.ts              # Entry point, khởi động server
├── dist/                       # Build output (auto-generated)
├── node_modules/              # Dependencies
├── .gitignore
├── package.json
├── tsconfig.json              # TypeScript config
├── nodemon.json               # Nodemon config
└── README.md
```

## 📦 Thư viện sử dụng

### Dependencies chính

| Thư viện | Version | Chức năng |
|----------|---------|-----------|
| **express** | ^4.18.x | Framework web cho Node.js, xử lý HTTP requests/responses |
| **mongoose** | ^8.x.x | ODM cho MongoDB, quản lý database schema và queries |
| **dotenv** | ^16.x.x | Load biến môi trường từ file .env |
| **cors** | ^2.8.x | Enable Cross-Origin Resource Sharing, cho phép frontend gọi API |
| **helmet** | ^7.x.x | Bảo mật HTTP headers, chống các lỗ hổng phổ biến |
| **morgan** | ^1.10.x | HTTP request logger, ghi log mọi request đến server |

### Dev Dependencies

| Thư viện | Version | Chức năng |
|----------|---------|-----------|
| **typescript** | ^5.x.x | Ngôn ngữ lập trình TypeScript |
| **@types/node** | ^20.x.x | Type definitions cho Node.js |
| **@types/express** | ^4.17.x | Type definitions cho Express |
| **@types/cors** | ^2.8.x | Type definitions cho CORS |
| **@types/morgan** | ^1.9.x | Type definitions cho Morgan |
| **@types/mongoose** | ^8.x.x | Type definitions cho Mongoose |
| **ts-node** | ^10.x.x | Chạy TypeScript trực tiếp không cần build |
| **nodemon** | ^3.x.x | Auto-restart server khi code thay đổi |

## 🔧 Yêu cầu hệ thống

- **Node.js**: >= 18.x
- **npm**: >= 9.x hoặc **yarn**: >= 1.22.x
- **MongoDB**: >= 6.x (local hoặc MongoDB Atlas)

## 🚀 Cài đặt

### 1. Clone repository

```bash
git clone <repository-url>
cd express-typescript-template
```

### 2. Cài đặt dependencies

```bash
npm install
```

hoặc

```bash
yarn install
```

## ⚙️ Cấu hình

### 1. Tạo file cấu hình

Tạo file `config/.env`:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# API Configuration
API_PREFIX=/api/v1

# Database Configuration
DB_URL=mongodb://localhost:27017/myapp
# Hoặc MongoDB Atlas:
# DB_URL=mongodb+srv://username:password@cluster.mongodb.net/myapp
```

### 2. Giải thích các biến môi trường

- **PORT**: Cổng server chạy (mặc định: 3000)
- **NODE_ENV**: Môi trường (`development`, `production`, `test`)
- **API_PREFIX**: Prefix cho tất cả API routes (VD: `/api/v1`)
- **DB_URL**: Connection string MongoDB

## 🏃 Chạy ứng dụng

### Development mode (với auto-reload)

```bash
npm run dev
```

Server sẽ chạy tại `http://localhost:3000`

### Build production

```bash
npm run build
```

Build output sẽ ở thư mục `dist/`

### Chạy production

```bash
npm start
```

hoặc

```bash
npm run start:prod
```

## 📂 Chi tiết các thư mục

### 1. `config/`
**Chức năng**: Chứa file cấu hình môi trường

- `.env`: Biến môi trường (PORT, DB_URL, API keys...)
- ⚠️ **Không commit file này lên Git** (thêm vào .gitignore)

### 2. `src/config/`
**Chức năng**: Load và export cấu hình cho ứng dụng

- `index.ts`: Đọc biến từ .env, export các config constants
- Centralized configuration management
- Type-safe config objects

### 3. `src/controllers/`
**Chức năng**: Xử lý business logic cho các requests

- Nhận request từ routes
- Xử lý logic, tương tác với database
- Trả về response hoặc chuyển error cho middleware
- Mỗi controller tương ứng với một resource (User, Product, Order...)

**Ví dụ**: `health.controller.ts` - Kiểm tra trạng thái server

### 4. `src/db/`
**Chức năng**: Quản lý kết nối database

- `Database.ts`: Kết nối MongoDB với Mongoose
- Xử lý connection errors
- Log connection status

### 5. `src/middlewares/`
**Chức năng**: Các middleware xử lý request trước khi đến controller

- `error.middleware.ts`:
  - Global error handler
  - Xử lý Mongoose errors (CastError, ValidationError, Duplicate Key)
  - Format error response

- `notFound.middleware.ts`:
  - Xử lý 404 Not Found
  - Chạy khi không có route nào match

### 6. `src/models/`
**Chức năng**: Định nghĩa Mongoose schemas và models

- Cấu trúc dữ liệu trong MongoDB
- Validation rules
- Virtual fields, methods, hooks
- Index definitions

**Ví dụ model**:
```typescript
// models/User.model.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model<IUser>('User', UserSchema);
```

### 7. `src/routes/`
**Chức năng**: Định nghĩa API endpoints

- `index.ts`: Route chính, tổng hợp tất cả routes con
- `*.routes.ts`: Routes cho từng resource
- Map HTTP methods (GET, POST, PUT, DELETE) với controllers
- Apply middlewares cho từng route

**Cấu trúc route**:
```typescript
router.get('/users', getAllUsers);          // GET /api/v1/users
router.post('/users', createUser);          // POST /api/v1/users
router.get('/users/:id', getUserById);      // GET /api/v1/users/123
router.put('/users/:id', updateUser);       // PUT /api/v1/users/123
router.delete('/users/:id', deleteUser);    // DELETE /api/v1/users/123
```

### 8. `src/types/`
**Chức năng**: TypeScript type definitions và interfaces

- Custom types cho ứng dụng
- API response types
- Request/Response interfaces
- Extend Express types

### 9. `src/utils/`
**Chức năng**: Utility functions và helpers

- `logger.ts`: Custom logger (info, error, warn, debug)
- Các hàm tái sử dụng (validation, formatting, encryption...)
- Helper functions

### 10. `src/app.ts`
**Chức năng**: Khởi tạo và cấu hình Express application

- Setup middlewares (helmet, cors, morgan, body-parser)
- Mount routes
- Setup error handlers
- **Không start server** (export app để test)

### 11. `src/server.ts`
**Chức năng**: Entry point - Khởi động server

- Load environment variables
- Kết nối database
- Start HTTP server
- Xử lý uncaughtException và unhandledRejection
- Graceful shutdown

## 🔌 API Endpoints

### Health Check

```http
GET /api/v1/health
```

**Response**:
```json
{
  "success": true,
  "message": "Server is running",
  "data": {
    "uptime": 123.456,
    "timestamp": "2025-10-01T10:30:45.123Z",
    "environment": "development"
  }
}
```

### Thêm routes mới

1. Tạo model trong `models/`
2. Tạo controller trong `controllers/`
3. Tạo routes trong `routes/`
4. Import vào `routes/index.ts`

## ⚠️ Error Handling

### Error Response Format

```json
{
  "success": false,
  "message": "Error message here",
  "error": "Stack trace (chỉ ở development)"
}
```

### Các loại error được xử lý

1. **CastError**: Invalid MongoDB ObjectId
2. **ValidationError**: Mongoose validation failed
3. **Duplicate Key Error**: Trùng unique field
4. **404 Not Found**: Route không tồn tại
5. **Custom AppError**: Tự định nghĩa error với status code

### Ném error trong controller

```typescript
import { AppError } from '../middlewares/error.middleware';

// Ném error với status code tùy chỉnh
throw new AppError('User not found', 404);
throw new AppError('Unauthorized', 401);
throw new AppError('Invalid input', 400);
```

## 🛡️ Security Features

- **Helmet**: Bảo vệ HTTP headers
- **CORS**: Kiểm soát cross-origin requests
- **Environment Variables**: Ẩn thông tin nhạy cảm
- **Error Handling**: Không expose stack trace ở production
- **Input Validation**: Mongoose schema validation

## 📝 Logging

Morgan logs tất cả HTTP requests với format:

- **Development**: `dev` format (màu sắc, dễ đọc)
- **Production**: `combined` format (Apache style, chi tiết)

Custom logger trong `utils/logger.ts`:
```typescript
logger.info('Server started');
logger.error('Database connection failed');
logger.warn('Deprecated API called');
logger.debug('Debug info'); // Chỉ ở development
```

## 🧪 Testing

```bash
# Chạy tests (cần cài thêm Jest)
npm test

# Test coverage
npm run test:coverage
```

## 📚 Scripts trong package.json

```json
{
  "scripts": {
    "dev": "nodemon src/server.ts",           // Development với auto-reload
    "build": "tsc",                           // Build TypeScript to JavaScript
    "start": "node dist/server.js",           // Chạy production build
    "start:prod": "NODE_ENV=production node dist/server.js"
  }
}
```

## 🤝 Contributing

1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📄 License

MIT License

## 👥 Author

Your Name - [your@email.com](mailto:your@email.com)

## 🔗 Links hữu ích

- [Express Documentation](https://expressjs.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

---

⭐ **Happy Coding!** ⭐