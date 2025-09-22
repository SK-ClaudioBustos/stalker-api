import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CustomExceptionHandlerFilter } from './filters/custom-exception-handler.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1');
  app.enableCors({
    origin: process.env.FRONTEND_URL,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  const PORT = process.env.PORT ?? 3000;
  app.useGlobalFilters(new CustomExceptionHandlerFilter());
  const logger = new Logger();
  logger.debug(
    `Enlace para acceder al Graphql Playground: ${process.env.GRAPHL_URL}`,
  );
  await app.listen(PORT);
}
bootstrap();
