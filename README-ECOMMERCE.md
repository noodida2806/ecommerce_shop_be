# E-Commerce Shop Backend

Backend API cho hệ thống thương mại điện tử E-Commerce Shop, được xây dựng với Express.js, TypeScript và PostgreSQL. Hệ thống cung cấp các chức năng quản lý người dùng, sản phẩm, đơn hàng và thanh toán.

## 📋 Mục lục

- [Tổng quan dự án](#tổng-quan-dự-án)
- [Tính năng chính](#tính-năng-chính)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Thư viện sử dụng](#thư-viện-sử-dụng)
- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Cài đặt](#cài-đặt)
- [Cấu hình](#cấu-hình)
- [Chạy ứng dụng](#chạy-ứng-dụng)
- [Chi tiết các thư mục](#chi-tiết-các-thư-mục)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Error Handling](#error-handling)
- [Authentication & Authorization](#authentication--authorization)

## 🎯 Tổng quan dự án

E-Commerce Shop Backend là một RESTful API được thiết kế để phục vụ cho nền tảng thương mại điện tử hoàn chỉnh. Dự án sử dụng kiến trúc hiện đại với TypeScript để đảm bảo type safety, PostgreSQL cho database reliability, và Express.js cho hiệu năng cao.

### Tính năng chính

#### ✅ Đã triển khai
- **Project Setup**: TypeScript + Express.js + PostgreSQL
- **Database Integration**: TypeORM với PostgreSQL
- **User Entity**: Cấu trúc người dùng đầy đủ với authentication fields
- **Health Check**: Endpoint kiểm tra trạng thái server
- **Error Handling**: Global error handling middleware
- **Database Migrations**: TypeORM migration system

#### 🔄 Đang phát triển
- **Authentication System**: JWT token management
- **User Management**: Registration, login, profile management
- **Product Management**: CRUD operations cho sản phẩm
- **Order System**: Quản lý đơn hàng và giỏ hàng

#### 📋 Lộ trình phát triển
- **Payment Integration**: Kết nối cổng thanh toán
- **Review System**: Đánh giá sản phẩm
- **Admin Dashboard**: Quản trị hệ thống
- **Analytics**: Báo cáo và thống kê
- **Notification System**: Thông báo real-time

## 📁 Cấu trúc thư mục

```
be-e-commerce/
├── src/
│   ├── database/
│   │   ├── config/
│   │   │   └── database.config.ts    # Cấu hình TypeORM
│   │   └── migrations/               # Database migrations
│   ├── entities/
│   │   ├── base.entity.ts            # Entity base class
│   │   └── user.entity.ts            # User entity schema
│   ├── controllers/
│   │   └── health.controller.ts      # Controller xử lý logic
│   ├── middlewares/
│   │   ├── error.middleware.ts       # Xử lý lỗi
│   │   └── notFound.middleware.ts    # Xử lý 404
│   ├── routes/
│   │   ├── index.ts                  # Route chính
│   │   └── health.routes.ts          # Health check routes
│   ├── types/
│   │   └── index.ts                  # TypeScript types/interfaces
│   ├── utils/
│   │   └── logger.ts                 # Utility functions
│   ├── app.ts                        # Khởi tạo Express app
│   └── server.ts                     # Entry point, khởi động server
├── dist/                             # Build output (auto-generated)
├── node_modules/                    # Dependencies
├── .env
├── .gitignore
├── package.json
├── tsconfig.json                    # TypeScript config
├── nodemon.json                     # Nodemon config
└── README.md
```

## 📦 Thư viện sử dụng

### Dependencies chính

| Thư viện | Version | Chức năng |
|----------|---------|-----------|
| **express** | ^5.1.x | Framework web cho Node.js, xử lý HTTP requests/responses |
| **typeorm** | ^0.3.x | ORM cho PostgreSQL, quản lý database schema và queries |
| **pg** | ^8.11.x | PostgreSQL client cho Node.js |
| **class-validator** | ^0.14.x | Validation decorators cho DTOs |
| **class-transformer** | ^0.5.x | Transform objects với decorators |
| **dotenv** | ^17.2.x | Load biến môi trường từ file .env |
| **cors** | ^2.8.x | Enable Cross-Origin Resource Sharing, cho phép frontend gọi API |
| **helmet** | ^8.1.x | Bảo mật HTTP headers, chống các lỗ hổng phổ biến |
| **morgan** | ^1.10.x | HTTP request logger, ghi log mọi request đến server |
| **reflect-metadata** | ^0.1.x | Metadata reflection API cho decorators |

### Dev Dependencies

| Thư viện | Version | Chức năng |
|----------|---------|-----------|
| **typescript** | ^5.9.x | Ngôn ngữ lập trình TypeScript |
| **@types/node** | ^24.6.x | Type definitions cho Node.js |
| **@types/express** | ^5.0.x | Type definitions cho Express |
| **@types/cors** | ^2.8.x | Type definitions cho CORS |
| **@types/morgan** | ^1.9.x | Type definitions cho Morgan |
| **ts-node** | ^10.9.x | Chạy TypeScript trực tiếp không cần build |
| **nodemon** | ^3.1.x | Auto-restart server khi code thay đổi |

## 🔧 Yêu cầu hệ thống

- **Node.js**: >= 18.x
- **npm**: >= 9.x hoặc **yarn**: >= 1.22.x
- **PostgreSQL**: >= 14.x (local hoặc cloud database)

## 🚀 Cài đặt

### 1. Clone repository

```bash
git clone <repository-url>
cd be-e-commerce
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

Tạo file `.env` ở root directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# API Configuration
API_PREFIX=/api/v1

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=yourpassword
DB_DATABASE=ecommerce_shop

# JWT Configuration
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRES_IN=30d
```

### 2. Giải thích các biến môi trường

- **PORT**: Cổng server chạy (mặc định: 3000)
- **NODE_ENV**: Môi trường (`development`, `production`, `test`)
- **API_PREFIX**: Prefix cho tất cả API routes (VD: `/api/v1`)
- **DB_HOST**: PostgreSQL server host
- **DB_PORT**: PostgreSQL server port (mặc định: 5432)
- **DB_USERNAME**: PostgreSQL username
- **DB_PASSWORD**: PostgreSQL password
- **DB_DATABASE**: PostgreSQL database name
- **JWT_SECRET**: Secret key cho JWT tokens
- **JWT_EXPIRES_IN**: Thời gian hết hạn access token
- **REFRESH_TOKEN_SECRET**: Secret key cho refresh tokens
- **REFRESH_TOKEN_EXPIRES_IN**: Thời gian hết hạn refresh token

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

### 1. `src/database/`
**Chức năng**: Quản lý kết nối và migrations cho PostgreSQL

- `config/database.config.ts`: Cấu hình TypeORM connection
- `migrations/`: Database migration files
- Xử lý connection errors và logging

### 2. `src/entities/`
**Chức năng**: Định nghĩa TypeORM entities và relationships

- `base.entity.ts`: Base entity class với common fields (id, createdAt, updatedAt)
- `user.entity.ts`: User entity với authentication fields
- Validation rules và relationships
- Index definitions cho performance

**Ví dụ entity**:
```typescript
// entities/user.entity.ts
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { BaseEntity } from "./base.entity";

@Entity("users")
export class User extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", nullable: false })
  name!: string;

  @Column({ type: "varchar", unique: true, nullable: false })
  email!: string;

  @Column({ type: "varchar", nullable: false, select: false })
  password!: string;

  @Column({ type: "jsonb" })
  address!: Address[];

  @Column({ default: "user" })
  role!: string;

  @Column({ type: "boolean", default: true })
  isActive!: boolean;
}
```

### 3. `src/controllers/`
**Chức năng**: Xử lý business logic cho các requests

- Nhận request từ routes
- Xử lý logic, tương tác với database thông qua repositories
- Trả về response hoặc chuyển error cho middleware
- Mỗi controller tương ứng với một resource (User, Product, Order...)

**Ví dụ**: `health.controller.ts` - Kiểm tra trạng thái server

### 4. `src/middlewares/`
**Chức năng**: Các middleware xử lý request trước khi đến controller

- `error.middleware.ts`:
  - Global error handler
  - Xử lý TypeORM errors và validation errors
  - Format error response

- `notFound.middleware.ts`:
  - Xử lý 404 Not Found
  - Chạy khi không có route nào match

### 5. `src/routes/`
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

### 6. `src/types/`
**Chức năng**: TypeScript type definitions và interfaces

- Custom types cho ứng dụng
- API response types
- Request/Response interfaces
- DTOs (Data Transfer Objects)
- Extend Express types

### 7. `src/utils/`
**Chức năng**: Utility functions và helpers

- `logger.ts`: Custom logger (info, error, warn, debug)
- Các hàm tái sử dụng (validation, formatting, encryption...)
- Helper functions

### 8. `src/app.ts`
**Chức năng**: Khởi tạo và cấu hình Express application

- Setup middlewares (helmet, cors, morgan, body-parser)
- Mount routes
- Setup error handlers
- **Không start server** (export app để test)

### 9. `src/server.ts`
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

### Authentication Endpoints (Định nghĩa trong tương lai)

```http
POST /api/v1/auth/register      # Đăng ký người dùng mới
POST /api/v1/auth/login         # Đăng nhập
POST /api/v1/auth/refresh       # Làm mới access token
POST /api/v1/auth/logout        # Đăng xuất
GET  /api/v1/auth/profile       # Lấy thông tin profile
PUT  /api/v1/auth/profile       # Cập nhật profile
```

### User Management Endpoints (Định nghĩa trong tương lai)

```http
GET    /api/v1/users             # Lấy danh sách users
GET    /api/v1/users/:id         # Lấy chi tiết user
POST   /api/v1/users             # Tạo user mới
PUT    /api/v1/users/:id         # Cập nhật user
DELETE /api/v1/users/:id         # Xóa user
```

### Product Endpoints (Định nghĩa trong tương lai)

```http
GET    /api/v1/products          # Lấy danh sách sản phẩm
GET    /api/v1/products/:id      # Lấy chi tiết sản phẩm
POST   /api/v1/products          # Tạo sản phẩm mới
PUT    /api/v1/products/:id      # Cập nhật sản phẩm
DELETE /api/v1/products/:id      # Xóa sản phẩm
```

### Order Endpoints (Định nghĩa trong tương lai)

```http
GET    /api/v1/orders            # Lấy danh sách đơn hàng
GET    /api/v1/orders/:id        # Lấy chi tiết đơn hàng
POST   /api/v1/orders            # Tạo đơn hàng mới
PUT    /api/v1/orders/:id        # Cập nhật đơn hàng
DELETE /api/v1/orders/:id        # Xóa đơn hàng
```

### Thêm routes mới

1. Tạo entity trong `entities/`
2. Tạo controller trong `controllers/`
3. Tạo routes trong `routes/`
4. Import vào `routes/index.ts`

## 🗄️ Database Schema

### Current Entities

#### User Entity
```sql
-- PostgreSQL table structure for users
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    address JSONB,
    role VARCHAR(50) DEFAULT 'user',
    permissions TEXT[],
    avatar VARCHAR(255),
    bio TEXT,
    refresh_token VARCHAR(255),
    reset_password_token VARCHAR(255),
    reset_password_expires TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Address Type
```typescript
interface Address {
  addressType: string;    // 'home', 'office', 'shipping'
  country: string;
  city: string;
  ward: string;
  street: string;
  zipCode: string;
}
```

### Future Entities (Định nghĩa)

- **Product**: Sản phẩm với thông tin chi tiết, giá, inventory
- **Category**: Danh mục sản phẩm
- **Order**: Đơn hàng với thông tin khách hàng, sản phẩm, thanh toán
- **OrderItem**: Chi tiết sản phẩm trong đơn hàng
- **Payment**: Thông tin thanh toán
- **Review**: Đánh giá sản phẩm
- **Cart**: Giỏ hàng người dùng

## 🔐 Authentication & Authorization

### Features (Định nghĩa trong tương lai)

- **JWT Authentication**: Access token và refresh token
- **Role-based Access Control**: Admin, User, Manager roles
- **Password Security**: Hashing với bcrypt
- **Email Verification**: Xác thực email người dùng
- **Password Reset**: Quên mật khẩu
- **Account Lockout**: Khóa tài khoản sau nhiều lần đăng nhập thất bại

### Security Headers

- **Helmet**: Bảo vệ HTTP headers
- **CORS**: Kiểm soát cross-origin requests
- **Rate Limiting**: Giới hạn request để prevent abuse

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

1. **TypeORM Errors**: Database connection và query errors
2. **Validation Errors**: Class-validator validation failures
3. **404 Not Found**: Route không tồn tại
4. **Custom AppError**: Tự định nghĩa error với status code

### Ném error trong controller

```typescript
import { AppError } from '../middlewares/error.middleware';

// Ném error với status code tùy chỉnh
throw new AppError('User not found', 404);
throw new AppError('Unauthorized', 401);
throw new AppError('Invalid input', 400);
```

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

## 📚 Scripts trong package.json

```json
{
  "scripts": {
    "dev": "nodemon src/server.ts",           // Development với auto-reload
    "build": "tsc",                           // Build TypeScript to JavaScript
    "start": "node dist/server.js",           // Chạy production build
    "start:prod": "NODE_ENV=production node dist/server.js",
    "typeorm": "typeorm-ts-node-commonjs",
    "migration:generate": "npm run typeorm -- migration:generate -d src/database/config/database.config.ts",
    "migration:run": "npm run typeorm -- migration:run -d src/database/config/database.config.ts",
    "migration:revert": "npm run typeorm -- migration:revert -d src/database/config/database.config.ts"
  }
}
```

### Database Migration Commands

```bash
# Generate migration từ entity changes
npm run migration:generate -- --name=AddUserTable

# Run pending migrations
npm run migration:run

# Revert last migration
npm run migration:revert
```

## 🛡️ Security Features

- **Helmet**: Bảo vệ HTTP headers
- **CORS**: Kiểm soát cross-origin requests
- **Environment Variables**: Ẩn thông tin nhạy cảm
- **Error Handling**: Không expose stack trace ở production
- **Input Validation**: Class-validator với decorators
- **Database Security**: TypeORM query escaping
- **JWT Security**: Token expiration và refresh mechanism

## 🚀 Deployment

### Environment Setup

1. **Production Database**: PostgreSQL production instance
2. **Environment Variables**: Set all required .env variables
3. **Build**: `npm run build`
4. **Run Migrations**: `npm run migration:run`
5. **Start**: `npm run start:prod`

### Docker Deployment (Định nghĩa trong tương lai)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use proper error handling
- Write meaningful commit messages
- Keep functions small and focused
- Add proper validation and sanitization

## 📄 License

MIT License

## 👥 Author

E-Commerce Shop Backend Team

## 📞 Contact

For questions or support, please contact the development team.

## 🔄 Roadmap

### Phase 1: Core Features ✅
- [x] Project setup with TypeScript
- [x] PostgreSQL database integration
- [x] Basic user entity structure
- [x] Health check endpoint
- [x] Error handling middleware

### Phase 2: Authentication System 🔄
- [ ] User registration and login
- [ ] JWT token management
- [ ] Password reset functionality
- [ ] Email verification
- [ ] Role-based access control

### Phase 3: Product Management 📋
- [ ] Product CRUD operations
- [ ] Category management
- [ ] Product images upload
- [ ] Product search and filtering
- [ ] Inventory management

### Phase 4: Order System 🛒
- [ ] Cart management
- [ ] Order creation and management
- [ ] Payment integration
- [ ] Order status tracking
- [ ] Order history

### Phase 5: Advanced Features 🚀
- [ ] Review and rating system
- [ ] Wishlist functionality
- [ ] Admin dashboard
- [ ] Analytics and reporting
- [ ] Notification system

---

**Last Updated**: October 2025
