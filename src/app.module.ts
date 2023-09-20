import { adminModule } from './admin/admin.module';
import { managerModule } from './manager/manager.module';
import { JwtModule } from '@nestjs/jwt';
/* eslint-disable prettier/prettier */
import { prismaModule } from './prisma/prisma.module';
import { bookmarkModule } from './bookmark/bookmark.module';
import { userModule } from './user/user.module';
import { authModule } from './auth/auth.module';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AccessControlModule } from 'nest-access-control';
import { rbac_policy } from './auth/rbac-policy';
// import { APP_GUARD } from '@nestjs/core';
// import { payloadGuard } from './auth/guards';
import { wordModule } from './word/word.Module';
import { payloadGuard } from './auth/guards/auth.guard';


@Module({
  imports: [authModule, userModule ,bookmarkModule, prismaModule, wordModule,managerModule, adminModule,
    ConfigModule.forRoot({
      isGlobal: true // because we want configService maybe in all of our classes we should make it global (if we use @global that makes all other import global as well)
    },
    ) ,
  AccessControlModule.forRoles(rbac_policy), // we put rbac policy here and its insteanceof roles builder
  ],
  controllers: [AppController],
  providers: [AppService
  ],
})
export class AppModule {}
