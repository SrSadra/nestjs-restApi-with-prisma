/* eslint-disable prettier/prettier */
import { prismaModule } from '../../libs/shared/src/prisma/prisma.module';
import { authService } from './auth.service';
import { authController } from './auth.controller';
import { Module } from "@nestjs/common";
import { JwtModule } from '@nestjs/jwt';
import { jwtStrategy } from '../../libs/shared/src/strategy';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '../../libs/shared/src/typeorm/entities/User';
import { googleStrategy } from '../../libs/shared/src/strategy/google.strategy';
import { profileRepository } from '@app/shared/interfaces/repos/profile.repository';
import { Profile } from '@app/shared/typeorm/entities/Profile';
import { userRepository } from '@app/shared/interfaces/repos/user.repository';


@Module({
    imports : [prismaModule ,JwtModule.register({}) , TypeOrmModule.forFeature([UserEntity, Profile])], // for using userRep inside its service
    controllers : [authController],
    providers : [authService , googleStrategy, profileRepository, userRepository,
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