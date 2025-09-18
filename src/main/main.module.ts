import { Module } from '@nestjs/common';
import { MainService } from './main.service';
import { MainController } from './main.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '@app/shared/typeorm/entities/User';
import { WordEntity } from '@app/shared/typeorm/entities/Word';
import { RequestedWordEntity } from '@app/shared/typeorm/entities/RequestedWord';
import { CommentEntity } from '@app/shared/typeorm/entities/Comment';
import { EventsEntity } from '@app/shared/typeorm/entities/Events';
import { reqWordRepository } from '@app/shared/interfaces/repos/reqWord.repository';
import { commentRepository } from '@app/shared/interfaces/repos/comment.repository';
import { eventRepository } from '@app/shared/interfaces/repos/event.repository';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, WordEntity, RequestedWordEntity , CommentEntity , EventsEntity])],
  controllers : [MainController],
  providers: [MainService, reqWordRepository , commentRepository , eventRepository]
})
export class MainModule {}
