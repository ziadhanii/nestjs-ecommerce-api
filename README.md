# NestJS E-Commerce API
**Live:** https://nestjs-ecommerce-api-theta.vercel.app/swagger


A NestJS REST API for users and authentication: JWT login, registration, email password-reset codes, user management with pagination, self-service account endpoints, localized error and validation messages, and Swagger docs.

The repository name comes from the original plan. Products, categories, carts, orders and payments are **not** implemented yet; what exists is the account and auth side.

## Live demo

- Base URL: **https://nestjs-ecommerce-api-theta.vercel.app** - Swagger UI at [`/swagger`](https://nestjs-ecommerce-api-theta.vercel.app/swagger)
- `POST /auth/register` then `POST /auth/login` both work against the live instance.

Runs on Vercel's free Hobby plan as a serverless function (`api/index.ts` boots the same Nest app, `vercel.json` routes every path to it and bundles `src/i18n`), with data in a free MongoDB Atlas M0 cluster. `tsconfig.build.json` excludes `api/` so `nest build` still emits `dist/main.js` for a normal `npm start`.


## Stack

- NestJS 11 on Express, TypeScript
- MongoDB with Mongoose (`@nestjs/mongoose`)
- `@nestjs/jwt` for tokens, `bcrypt` for password hashing
- `class-validator` / `class-transformer` for DTO validation and serialization
- `nestjs-i18n` for localized errors and validation messages (`en`, `ar`, `de`, `fr`, `it`, `es`)
- `@nestjs-modules/mailer` + `nodemailer` for password-reset email (Ethereal SMTP)
- `@nestjs/swagger` for docs at `/swagger`

## Structure

```text
src/
  auth/        register, login, forgot-password, verify-reset-code, reset-password;
               JWT + roles guards, @Auth() decorator, @CurrentUser()
  account/     GET/PUT /account/me, PUT /account/status (authenticated user)
  user/        /users CRUD, pagination query DTO, schema, enums, errors
  mail/        mailer wrapper
  i18n/        translation files per language
  shared/      Result/AppError, toProblem(), PaginatedResult, Serialize interceptor, email template
  app.module.ts
  main.ts      global validation pipe + filter, Swagger setup
```

## Design notes

- Domain failures are values, not exceptions: services return `Result<T>` with an `AppError` (code, description, status). Controllers call `toProblem(result)`, which throws an `HttpException` whose body is `{ title, status, error: { code, description } }` and translates the description with `nestjs-i18n` for the request's `Accept-Language`.
- One `@Auth(...roles)` decorator applies both guards: `AuthGuard` verifies the bearer token (optionally against `JWT_ISSUER` / `JWT_AUDIENCE`) and `RolesGuard` reads the `roles` claim, letting `admin` through everything.
- `I18nValidationPipe` runs with `whitelist`, `transform` and `forbidNonWhitelisted`, and `I18nValidationExceptionFilter` reshapes errors into `{ field, messages }`.
- `@Serialize(UserDto)` uses `excludeExtraneousValues`, so password, verification code and internal fields never reach a response. The same interceptor unwraps `PaginatedResult` into `{ data, meta }`.
- Password reset: `crypto.randomInt` generates a 6-digit code with a 10-minute TTL stored on the user document, sent through an HTML email. The code is checked in `verify-reset-code` and checked again in `reset-password`, then cleared.
- Password hashing happens in a Mongoose `pre('save')` hook, and the field is `select: false`, so login and password change opt in explicitly.
- `QueryDto` holds the list contract: `page`, `limit` (max 100), `search` over name/email, and a whitelisted `sortBy` / `sortOrder`.

## Status

Auth, account and user endpoints are complete and wired into Swagger.

The `/users` routes are open right now: the `@Auth(UserRoleEnum.ADMIN)` decorator on `UserController` is commented out, so only `/account/*` actually sits behind the guards.

Not implemented: products, categories, carts, orders, payments. Also missing: refresh tokens, rate limiting (a `TooManyRequests` error is defined but unused), and email verification. `PUT /account/status` deactivates the account rather than toggling it. The Swagger description in `src/main.ts` still lists the modules from the original plan.

Tests: only the default scaffold end-to-end spec is present, and it expects a `Hello World!` route that does not exist, so `npm run test:e2e` fails. There are no unit tests.

## Run it

```bash
npm install
```

`.env`:

```env
PORT=3000
DATABASE_URL=mongodb://localhost:27017/nest-ecommerce
JWT_SECRET=your_jwt_secret
EMAIL_USERNAME=your_ethereal_username
EMAIL_PASSWORD=your_ethereal_password
```

`JWT_ISSUER` and `JWT_AUDIENCE` are optional: tokens are signed without them, so set them only if you also add the matching claims to the signing options.

```bash
npm run start:dev      # watch mode
npm run build && npm run start:prod
```

- API: `http://localhost:3000`
- Swagger: `http://localhost:3000/swagger`
