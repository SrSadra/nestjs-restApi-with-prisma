/* eslint-disable prettier/prettier */
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {SwaggerModule , DocumentBuilder} from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe()); // this validationpipe is now global that checks inputs with help of class validator in classes

  //swagger documentation
  const config = new DocumentBuilder()
  .setTitle('dictionary')
  .setDescription('The german dictionary API description')
  .setVersion('1.0')
  .addTag('dic')
  .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('documentation/swagger', app, document);


  await app.listen(30000);
}
bootstrap();


// for mysql npm i typeorm @nestjs/typeorm mysql2

// for documentation using swagger npm install --save @nestjs/swagger
