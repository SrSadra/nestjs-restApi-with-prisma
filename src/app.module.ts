import { adminModule } from './admin/admin.module';
import { managerModule } from './manager/manager.module';
import { bookmarkModule } from './bookmark/bookmark.module';
import { userModule } from './user/user.module';
import { authModule } from './auth/auth.module';
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AccessControlModule, ACGuard } from 'nest-access-control';
import { rbac_policy } from './auth/rbac-policy';
// import { APP_GUARD } from '@nestjs/core';
// import { payloadGuard } from './auth/guards';
import { wordModule } from './word/word.Module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '@app/shared/typeorm/entities/User';
import { Profile } from '@app/shared/typeorm/entities/Profile';
import { ProfileModule } from './user/profile/profile.module';
import {CacheModule} from "@nestjs/cache-manager"
import { LoggerMiddleware } from '@app/shared/middleware';
// import { LoggerModule } from './logger/logger.module';
import { PassportModule } from '@nestjs/passport';
import { MainController } from './main/main.controller';
import { MainModule } from './main/main.module';
import { WordEntity } from '@app/shared/typeorm/entities/Word';
import { ExampleEntity } from '@app/shared/typeorm/entities/Example';
import { CommentEntity } from '@app/shared/typeorm/entities/Comment';
import { RequestedWordEntity } from '@app/shared/typeorm/entities/RequestedWord';
import { TranslateEntity } from '@app/shared/typeorm/entities/Translate';
import { EventsEntity } from '@app/shared/typeorm/entities/Events';
import { redisStore } from "cache-manager-redis-yet"
import { dataSourceOption } from '@app/shared/typeorm/datasource';

@Module({
  imports: [authModule, userModule, bookmarkModule
    // , prismaModule
    , wordModule, ProfileModule, managerModule, adminModule,
    ConfigModule.forRoot({
      isGlobal: true // because we want configService maybe in all of our classes we should make it global (if we use @global that makes all other import global as well)
    },
    ) ,

  // TypeOrmModule.forRootAsync({
  //   imports: [ConfigModule],
  //   useFactory: (configService: ConfigService): any => ({
  //     type: 'mysql',
  //     host: configService.get("DB_HOST") || 'localhost', // <-- will be 'mysql' inside docker
  //     port: configService.get("DB_PORT") || 3306,
  //     username:configService.get("DB_USER") || 'root',
  //     password: configService.get("DB_PASSWORD") || 'rootpassword',
  //     database: configService.get("DB_NAME") || 'mydb',
  //     entities: [UserEntity , Profile,WordEntity , ExampleEntity , CommentEntity , RequestedWordEntity , TranslateEntity , EventsEntity], // class that we want to make a table from them
  //     autoLoadEntities : true, // this will automatically add entities to array when we use that entity in forFeature method (recomended)
  //     //Note that entities that aren't registered through the forFeature() method, but are only referenced from the entity (via a relationship), won't be included by way of the autoLoadEntities setting.
  //     // synchronize: true, // if we modify any entities it update synchronozily tables in db
  //   }),
  //   inject: [ConfigService],
    // })
    TypeOrmModule.forRoot(dataSourceOption)
  , 
    CacheModule.registerAsync({
      useFactory: async (configSer: ConfigService) => ({
        store: await redisStore({
          url: configSer.get("REDIS_URI"),
          ttl: 5000
        }),
      }),
      inject: [ConfigService],
      isGlobal: true,
    }),
  PassportModule.register({session : true}), MainModule, // this enables us to use session in strategies w/ passport
]
 ,
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes("*") // if you want use this middleware for every route use *
  }
}
