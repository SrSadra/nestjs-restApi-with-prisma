import { JwtModule } from '@nestjs/jwt';
/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";
import { managerController } from './manager.controller';
import { managerService } from './manager.service';

@Module({
    imports : [],
    controllers : [managerController],
    providers : [managerService]
})
export class managerModule {

}