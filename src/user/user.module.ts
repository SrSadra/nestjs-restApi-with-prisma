/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "@app/shared/typeorm/entities/User";
import { userController } from './user.controller';
import { userService } from "./user.service";
import { JwtModule } from '@nestjs/jwt';
import { Reflector } from "@nestjs/core";
import { CacheModule } from "@nestjs/cache-manager";


@Module({
    imports : [TypeOrmModule.forFeature([UserEntity]) , 
    CacheModule.register({ttl : 30000}) // caching for entire user component
    ],
    controllers : [userController],
    providers : [userService]
})
export class userModule {

}