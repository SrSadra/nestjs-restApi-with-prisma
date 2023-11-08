import { JwtModule } from '@nestjs/jwt';
import { adminService } from './admin.service';
import { adminControler } from './admin.controller';
/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";


@Module({
    imports : [JwtModule],
    controllers : [adminControler],
    providers : [adminService]
})
export class adminModule {

}