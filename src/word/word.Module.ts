import { TypeOrmModule } from '@nestjs/typeorm';
import { wordController } from './word.Controller';
import { wordService } from './word.service';
import { Module } from "@nestjs/common";
import { RequestedWordEntity } from '@app/shared/typeorm/entities/RequestedWord';
import { Profile } from '@app/shared/typeorm/entities/Profile';
import { wordRepository } from '@app/shared/interfaces/repos/word.repository';
import { WordEntity } from '@app/shared/typeorm/entities/Word';
import { jwtStrategy } from '@app/shared/strategy';
import { JwtAuthModule } from '@app/shared/strategy/JwtAuth.module';
import { profileRepository } from '@app/shared/interfaces/repos/profile.repository';
// import { LoggerModule } from 'src/logger/logger.module';

@Module({
    imports : [
        // LoggerModule
        TypeOrmModule.forFeature([RequestedWordEntity , Profile , WordEntity]),
        JwtAuthModule
    ],
    controllers : [wordController],
    providers : [wordService , wordRepository , profileRepository]
})
export class wordModule{
    
} 