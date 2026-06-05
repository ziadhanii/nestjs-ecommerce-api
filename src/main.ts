import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { I18nValidationExceptionFilter, I18nValidationPipe } from 'nestjs-i18n';
import { apiReference } from '@scalar/nestjs-api-reference';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new I18nValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.useGlobalFilters(
    new I18nValidationExceptionFilter({
      responseBodyFormatter: (_, exc, errors) => ({
        statusCode: exc.getStatus(),
        error: 'Validation Error',
        errors,
      }),
      errorFormatter: (errors) =>
        errors.map((error) => ({
          field: error.property,
          messages: Object.values(error.constraints ?? {}),
        })),
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('E-Commerce API')
    .setDescription(
      'REST API for managing users, products, categories, carts, orders, payments, and authentication.',
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter JWT access token',
      },
      'JWT-auth',
    )
    .addGlobalParameters({
      name: 'Accept-Language',
      in: 'header',
      required: false,
      description: 'Request language',
      schema: {
        type: 'string',
        default: 'en',
        enum: ['en', 'ar', 'de', 'fr', 'it', 'es'],
      },
    })
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('swagger', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  app.use(
    '/docs',
    apiReference({
      content: document,
    }),
  );

  const port = process.env.PORT || 3000;

  await app.listen(port);

  console.log(`Application is running on: http://localhost:${port}`);
  console.log(`Scalar Documentation: http://localhost:${port}/docs`);
  console.log(`Swagger Documentation: http://localhost:${port}/swagger`);
}

bootstrap();
