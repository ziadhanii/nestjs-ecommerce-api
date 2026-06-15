import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { I18nValidationExceptionFilter, I18nValidationPipe } from 'nestjs-i18n';
import { Request, Response } from 'express';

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
    customCssUrl: 'https://cdn.jsdelivr.net/npm/swagger-ui-dist/swagger-ui.css',
    customJs: [
      'https://cdn.jsdelivr.net/npm/swagger-ui-dist/swagger-ui-bundle.js',
      'https://cdn.jsdelivr.net/npm/swagger-ui-dist/swagger-ui-standalone-preset.js',
    ],
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  app.use('/', (req: Request, res: Response) => {
    res
      .status(200)
      .type('html')
      .send(
        `Welcome to the E-Commerce API! Visit <a href="${req.protocol}://${req.get('host')}/swagger">API documentation</a>`,
      );
  });

  const port = process.env.PORT || 3000;

  await app.listen(port);

  console.log(`Application is running on: http://localhost:${port}`);
  console.log(`Swagger Documentation: http://localhost:${port}/swagger`);
}

bootstrap();
