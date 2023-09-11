/* eslint-disable prettier/prettier */
import { prismaModule } from './prisma/prisma.module';
import { bookmarkModule } from './bookmark/bookmark.module';
import { userModule } from './user/user.module';
import { authModule } from './auth/auth.module';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [authModule, userModule, bookmarkModule, prismaModule, 
    ConfigModule.forRoot({
      isGlobal: true // because we want configService maybe in all of our classes we should make it global (if we use @global that makes all other import global as well)
    })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
