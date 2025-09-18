import { JwtModule } from '@nestjs/jwt';
import { adminService } from './admin.service';
import { adminControler } from './admin.controller';
import { Module } from "@nestjs/common";
import { TypeOrmModule } from '@nestjs/typeorm';
import { WordEntity } from '@app/shared/typeorm/entities/Word';
import { RequestedWordEntity } from '@app/shared/typeorm/entities/RequestedWord';
import { reqWordRepository } from '@app/shared/interfaces/repos/reqWord.repository';
import { wordRepository } from '@app/shared/interfaces/repos/word.repository';
import { JwtAuthModule } from '@app/shared/strategy/JwtAuth.module';
import { AccessControlModule } from 'nest-access-control';
import { rbac_policy } from 'src/auth/rbac-policy';
import { Profile } from '@app/shared/typeorm/entities/Profile';
import { profileRepository } from '@app/shared/interfaces/repos/profile.repository';
import { EventsEntity } from '@app/shared/typeorm/entities/Events';
import { eventRepository } from '@app/shared/interfaces/repos/event.repository';
import { CommentEntity } from '@app/shared/typeorm/entities/Comment';
import { commentRepository } from '@app/shared/interfaces/repos/comment.repository';


@Module({
    imports : [
        TypeOrmModule.forFeature([WordEntity , RequestedWordEntity , Profile , EventsEntity, CommentEntity]),
        AccessControlModule.forRoles(rbac_policy), // we put rbac policy here and its insteanceof roles builder
        JwtAuthModule
    ],
    controllers : [adminControler],
    providers : [adminService , reqWordRepository , wordRepository , profileRepository , eventRepository, commentRepository]
})
export class adminModule {

}