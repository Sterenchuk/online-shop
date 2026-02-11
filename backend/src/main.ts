import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AllExceptionsFilter } from './common/filters/all-exception.filter';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('shop');

  app.use(cookieParser());

  const configSerive = app.get(ConfigService);
  const port = configSerive.get<number>('PORT', 3000);
  const host = configSerive.get<string>('HOST', 'localhost');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      disableErrorMessages: configSerive.get<string>('NODE_ENV', 'develop') === 'prodaction',
      stopAtFirstError: false,
    }),
  );

  const httpAdapterHost = app.get(HttpAdapterHost);
  app.useGlobalFilters(new AllExceptionsFilter(httpAdapterHost));

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Shop API')
    .setDescription('The online shoping app API documantation')
    .addCookieAuth('access_token')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('shop-api/docs', app, document);

  await app.listen(port, host);
}
bootstrap();
