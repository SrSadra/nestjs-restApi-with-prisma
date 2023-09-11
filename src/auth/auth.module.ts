/* eslint-disable prettier/prettier */

import { authService } from './auth.service';
import { authController } from './auth.controller';
import { Module } from "@nestjs/common";


@Module({
    controllers : [authController],
    providers : [authService]
})
export class authModule {
    
}