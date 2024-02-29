/* eslint-disable prettier/prettier */
import { prismaModule } from './../prisma/prisma.module';
import { authService } from './auth.service';
import { authController } from './auth.controller';
import { Module } from "@nestjs/common";
import { JwtModule } from '@nestjs/jwt';
import { jwtStrategy } from './strategy';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../typeorm/entities/User';
import { googleStrategy } from './strategy/google.strategy';


@Module({
    imports : [prismaModule ,JwtModule.register({}) , TypeOrmModule.forFeature([User])], // for using userRep inside its service
    controllers : [authController],
    providers : [authService , jwtStrategy , googleStrategy,
        { // another ay to set provider is like this
            provide : "auth_service", // this is the token we should inject in other component e need
            // note that it is important every single service must have diffrent provide token because nest uses container to keep track
            // of providers and uses these tokens to map instance of providers class
            useClass : authService //instance 
        }
    ]
})
export class authModule {
    
}