/* eslint-disable prettier/prettier */
import { prismaModule } from './../prisma/prisma.module';
import { authService } from './auth.service';
import { authController } from './auth.controller';
import { Module } from "@nestjs/common";
import { JwtModule } from '@nestjs/jwt';
import { jwtStrategy } from './strategy';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../typeorm/entities/User';


@Module({
    imports : [prismaModule ,JwtModule.register({}) , TypeOrmModule.forFeature([User])], // for using userRep inside its service
    controllers : [authController],
    providers : [authService , jwtStrategy]
})
export class authModule {
    
}