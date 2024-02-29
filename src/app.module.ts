import { adminModule } from './admin/admin.module';
import { managerModule } from './manager/manager.module';
/* eslint-disable prettier/prettier */
import { prismaModule } from './prisma/prisma.module';
import { bookmarkModule } from './bookmark/bookmark.module';
import { userModule } from './user/user.module';
import { authModule } from './auth/auth.module';
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AccessControlModule } from 'nest-access-control';
import { rbac_policy } from './auth/rbac-policy';
// import { APP_GUARD } from '@nestjs/core';
// import { payloadGuard } from './auth/guards';
import { wordModule } from './word/word.Module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'typeorm/entities/User';
import { Profile } from 'typeorm/entities/Profile';
import { ProfileModule } from './user/profile/profile.module';
import {CacheModule} from "@nestjs/cache-manager"
import { LoggerMiddleware } from 'src/middleware';
import { LoggerModule } from './logger/logger.module';
import { MongooseModule } from '@nestjs/mongoose';
import { PassportModule } from '@nestjs/passport';


@Module({
  imports: [authModule, userModule ,bookmarkModule, prismaModule, wordModule,ProfileModule,managerModule, adminModule,
    ConfigModule.forRoot({
      isGlobal: true // because we want configService maybe in all of our classes we should make it global (if we use @global that makes all other import global as well)
    },
    ) ,
  AccessControlModule.forRoles(rbac_policy), // we put rbac policy here and its insteanceof roles builder
  TypeOrmModule.forRootAsync({
    imports: [ConfigModule],
    useFactory: (configService: ConfigService): any => ({
      type: 'mysql', // type of sql
      host: "localhost",
      port: "3306",
      username: configService.get("MYSQL_USERNAME"),
      password: configService.get("MYSQL_PASSWORD"),
      database: "nestjs-db",
      entities: [User , Profile], // class that we want to make a table from them
      // , autoLoadEntities : true // this will automatically add entities to array when we use that entity in forFeature method (recomended)
      //Note that entities that aren't registered through the forFeature() method, but are only referenced from the entity (via a relationship), won't be included by way of the autoLoadEntities setting.
      synchronize: true, // if we modify any entities it update synchronozily tables in db
    }),
    inject: [ConfigService],
  })
  , 
  CacheModule.register({
    ttl : 60, //amount of time data stored in cache and then avicted 
    max : 1000, // number of items stored in cache at once
    isGlobal : true
  }), 
  LoggerModule
  ,
  MongooseModule.forRootAsync({ // must be async for using this configures
    imports: [ConfigModule] , 
    useFactory : (configSer : ConfigService) => ({
      uri : configSer.get("MONGOODB_URL")
    }),
    inject : [ConfigService]
}),
  // PassportModule.register({session : true}) // this enables us to use session in strategies w/ passport
]
 ,
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes("auth"); // if you want use this middleware for every route use *
  }
}
