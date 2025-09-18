import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {SwaggerModule , DocumentBuilder} from "@nestjs/swagger";
import * as session from 'express-session';
import * as passport from 'passport';
import * as cookieParser from 'cookie-parser';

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

  // app.use(session({
  //   secret : "71,9479ch198h98,h",
  //   resave : false, //Enabling the resave option forces the session to be saved back to the session store, even if the session was never modified during the request
  //   saveUninitialized : false,
  //   cookie : {
  //     maxAge : 60000 
  //   }
  // }))
  app.use(passport.initialize());
  // app.use(passport.session());
  app.enableCors({
    origin: "http://localhost:3000",
    credentials: true
  })
  app.use(cookieParser());


  await app.listen(8080);
}
bootstrap();


// for mysql npm i typeorm @nestjs/typeorm mysql2

// for documentation using swagger npm install --save @nestjs/swagger
