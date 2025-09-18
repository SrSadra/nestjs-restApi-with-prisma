import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { commentRepository } from '@app/shared/interfaces/repos/comment.repository';
import { eventRepository } from '@app/shared/interfaces/repos/event.repository';
import { reqWordRepository } from '@app/shared/interfaces/repos/reqWord.repository';
import { Repository } from 'typeorm';
import { UserEntity } from '@app/shared/typeorm/entities/User';
import { WordEntity } from '@app/shared/typeorm/entities/Word';

@Injectable()
export class MainService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRep: Repository<UserEntity>,
    @InjectRepository(WordEntity)
    private readonly wordRep: Repository<WordEntity>,
    private readonly eventRep: eventRepository,
    private readonly commentRep: commentRepository,
    private readonly reqWordRep: reqWordRepository,
  ) {}

  async mainSummary() {
    const wordCount = await this.wordRep.count();
    const userCount = await this.userRep.count();
    console.log(userCount, wordCount);
    return { wordCount, userCount };
  }

    async adminSummary() {
      console.log("yoo");
      
    const wordCount = await this.wordRep.count();
    const userCount = await this.userRep.count();
    const eventCount = await this.eventRep.count();
    const comments = await this.commentRep.count();
    const reqWords = await this.reqWordRep.count();
      return [
        {
          title: 'Word Count',
          value: wordCount,
          target: 100,
        },
        {
          title: 'User Count',
          value: userCount,
          target: 100,
        },
        {
          title: 'Event Count',
          value: eventCount,
          target: eventCount,
        },
        {
          title: 'Comments Count',
          value: comments,
          target: 1000,
        },
        {
          title: 'Requested Words Count',
          value: reqWords,
          target: 50,
        },
      ];
  }
}
