/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "typeorm/entities/User";
import { userController } from './user.controller';
import { userService } from "./user.service";


@Module({
    imports : [TypeOrmModule.forFeature([User])],
    controllers : [userController],
    providers : [userService]
})
export class userModule {

}