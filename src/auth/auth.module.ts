/* eslint-disable prettier/prettier */

import { authService } from './auth.service';
import { authController } from './auth.controller';
import { Module } from "@nestjs/common";
import { JwtModule } from '@nestjs/jwt';
import { jwtStrategy } from './strategy';


@Module({
    imports : [JwtModule.register({})],
    controllers : [authController],
    providers : [authService , jwtStrategy]
})
export class authModule {
    
}