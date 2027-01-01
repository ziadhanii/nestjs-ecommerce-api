import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';
import { AppModule } from '../src/app.module';
import { configureApp } from '../src/app.setup';

const server = express();
let ready: Promise<void> | null = null;

export default async function handler(req: any, res: any) {
  if (!ready) {
    ready = (async () => {
      const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
      // Same pipes, filters, Swagger and welcome route as the local server.
      configureApp(app);
      await app.init();
    })();
  }
  await ready;
  server(req, res);
}
