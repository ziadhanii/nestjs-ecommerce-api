# NestJS E-Commerce API

A RESTful backend API for an e-commerce platform built with NestJS, TypeScript, and MongoDB. It currently provides JWT authentication, password reset via email verification codes, user management, self-service account management, multilingual error/validation responses, and interactive Swagger documentation.

## Technologies Used

- **NestJS (`@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express`)** – Modular Node.js framework with Express
- **TypeScript** – Strongly typed JavaScript
- **MongoDB & Mongoose (`@nestjs/mongoose`, `mongoose`)** – Document database and schema modeling
- **JWT (`@nestjs/jwt`) & `bcrypt`** – Token-based authentication, role-based guards, and password hashing
- **Swagger / OpenAPI (`@nestjs/swagger`, `swagger-ui-express`)** – Interactive API documentation at `/swagger`
- **Internationalization (`nestjs-i18n`)** – Localized error and validation messages (`en`, `ar`, `de`, `fr`, `it`, `es`) via the `Accept-Language` header
- **Email (`@nestjs-modules/mailer`, `nodemailer`)** – Transactional email delivery for password reset codes
- **Validation & Transformation (`class-validator`, `class-transformer`)** – DTO validation and response serialization
- **Testing & Tooling (`jest`, `supertest`, `eslint`, `prettier`)** – Unit/e2e testing and code quality

## Project Structure

```text
src/
├── account/        # Authenticated user profile & account status endpoints (/account)
├── auth/           # Login, registration, password reset, JWT & role guards (/auth)
├── i18n/           # Translation JSON files (ar, de, en, es, fr, it)
├── mail/           # Mailer service for sending emails
├── shared/         # Result/AppError helpers, pagination, serialization interceptor, email templates
├── user/           # User CRUD endpoints, DTOs, enums, and Mongoose schema (/users)
├── app.module.ts   # Root module configuration
└── main.ts         # App bootstrap, global validation pipe/filter, and Swagger setup
test/               # End-to-end tests
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB instance

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
DATABASE_URL=mongodb://localhost:27017/nest-ecommerce
JWT_SECRET=your_jwt_secret
EMAIL_USERNAME=your_ethereal_username
EMAIL_PASSWORD=your_ethereal_password
```

### Running the Application

```bash
# Development
npm run start

# Watch mode
npm run start:dev

# Production
npm run build
npm run start:prod
```

Once running, visit:

- API Base URL: `http://localhost:3000`
- Swagger UI: `http://localhost:3000/swagger`

### Running Tests

```bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# Test coverage
npm run test:cov
```
