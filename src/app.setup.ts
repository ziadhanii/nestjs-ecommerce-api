import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { I18nValidationExceptionFilter, I18nValidationPipe } from 'nestjs-i18n';
import { Request, Response } from 'express';

/**
 * Everything the app needs beyond creating it: validation, the i18n exception
 * filter, Swagger and the welcome route. Shared by the local bootstrap and the
 * Vercel serverless handler so both serve the same surface.
 */
export function configureApp(app: INestApplication) {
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
    swaggerOptions: { persistAuthorization: true },
  });

  app.use('/', (req: Request, res: Response) => {
    res
      .status(200)
      .type('html')
      .send(
        `Welcome to the E-Commerce API! Visit <a href="${req.protocol}://${req.get('host')}/swagger">API documentation</a>`,
      );
  });
}
