import {
  ForbiddenException,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UseInterceptors,
} from '@nestjs/common';
import { Status } from '@prisma/client';
import { prismaService } from '../../libs/shared/src/prisma/prisma.service';
import {
  CacheInterceptor,
  CacheTTL,
  CACHE_MANAGER,
} from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { wordRepository } from '@app/shared/interfaces/repos/word.repository';
import { reqWordRepository } from '@app/shared/interfaces/repos/reqWord.repository';
import { DataSource } from 'typeorm';
import { WordEntity } from '@app/shared/typeorm/entities/Word';
import { RequestedWordEntity } from '@app/shared/typeorm/entities/RequestedWord';
import { profileRepository } from '@app/shared/interfaces/repos/profile.repository';
import { Roles } from '@app/shared/enum/roles.enum';
import { profilePaginationDto } from '@app/shared/dto/profilePagination.dto';
import { eventRepository } from '@app/shared/interfaces/repos/event.repository';
import { NewEventDto } from '@app/shared/dto/event.dto';
import { commentRepository } from '@app/shared/interfaces/repos/comment.repository';

@Injectable()
export class adminService {
  constructor(
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    private readonly wordRep: wordRepository,
    private readonly reqWordRep: reqWordRepository,
    private readonly dataSource: DataSource,
    private readonly profileRep: profileRepository,
    private readonly eventRep: eventRepository,
    private readonly commentRep : commentRepository
  ) {}

  // @UseInterceptors(CacheInterceptor) // also like this for entire route
  // @CacheTTL(30000)
  // async getRequestedWords(){
  //     if (this.cacheManager.get("request-word")){
  //       return this.cacheManager.get("request-words");
  //     }
  //     else{
  //       const words = await this.prismaS.words.findMany();
  //       this.cacheManager.set("request-words" , words , 30000); // third arg is ttl  (30 second)
  //       // const words2 = this.cacheManager.get("request-words");
  //       // console.log(words2);
  //       // this.cacheManager.del("request-words");
  //       console.log(words);
  //       return words;
  //     }
  // }

  async acceptWord(wordId: number, acceptedById: number) {
    //later we will add the admin who accepted the word

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const acceptedWord = await this.reqWordRep.findByCondition({
        where: { id: wordId },
        relations: ['requestedBy', 'translates'],
      });
      console.log('tran', acceptedWord.translates);

      const result = this.wordRep.create({
        ...acceptedWord,
        profileId: acceptedWord.requestedBy.id,
        submittedBy: { id: acceptedWord.requestedBy.id },
      });
      await queryRunner.manager.save(WordEntity, result);
      await queryRunner.manager.delete(RequestedWordEntity, wordId);

      await queryRunner.commitTransaction();
      return result;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      console.error('Failed to accept word:', err);
      throw new InternalServerErrorException('Failed to accept word');
    } finally {
      await queryRunner.release();
    }
  }

  //   @UseGuards(jwtAuthGuard , ACGuard) // acguard is for using rbac strategy we have
  //   @Delete()
  //   @UseRoles({
  //       possession : "any", // delete "any" of words
  //       action : "delete",
  //       resource : "word" // it refrence to rbac-policy that we created
  //   })

  // async deleteWord(wordId : number){
  //   const findWord = await this.prismaS.words.delete({
  //     where : {
  //       wordId : wordId
  //     }
  //   })
  //   return findWord;
  // }

  async getUsers(pagination: profilePaginationDto) {
    const { role, page, limit, search } = pagination;
    const users = await this.profileRep.getPeginatedProfile(
      role,
      page,
      limit,
      search,
    );
    return users;
  }

  async getUserAllInfo(userId: number) {
    const profile = await this.profileRep.findByCondition({
      where: { user: { id: userId } },
      relations: {
        user: true,
      },
    });
    if (!profile) {
      throw new NotFoundException('user not found');
    }
    const user = profile.user;
    return {
      bio: profile.bio,
      username: profile.username,
      role: profile.role,
      firstname: user.firstname,
      lastname: user.lastname,
      userId: user.id,
      requestedWord: 'Show more',
      submittedWords: 'Show more',
      comments: 'Show more',
    };
  }

  async banUser(userId: number) {
    const profile = await this.profileRep.findByCondition({
      where: { user: { id: userId } },
    });
    if (!profile) {
      throw new NotFoundException('user not found');
    }
    profile.role = Roles.Banned;
    await this.profileRep.save(profile);
    return true;
  }

  async getAllAdminEvents() {
    const events = await this.eventRep.findAll();
    return events;
  }

  async createNewEvent(event: NewEventDto) {
    console.log(event);
    
    try {
      const foundedEvent = await this.eventRep.findOverlapEvent(event);
      if (foundedEvent) {
        throw new ForbiddenException('Event in this time already exist');
      }
      const newEvent = this.eventRep.create({
        title: event.title,
        start: event.start,
        end: event.end
      });
      return await this.eventRep.save(newEvent);
    } catch (err) {
      return err;
    }
  }


  async getLatestInteractions() {
    const reqWords = await this.reqWordRep.findAll({
      order: { createdAt: "DESC" },
      relations: {requestedBy: true},
      take: 5
    },);
    const formattedReq = reqWords.map((req) => {
      return {
        type: "reqWord", 
        data: req
      }
    })
    const comment = await this.commentRep.findAll({
      order: { createdAt: "DESC" },
      relations: { sender: true , word: true },
      take: 5
    });
    const formattedComment = comment.map((comment) => {
          return {
            type: 'comment',
            data: comment,
          };
        });
    const combined = [...formattedReq, ...formattedComment];

    const sortedCombined = combined.sort((a, b) => {
      return new Date(b.data.createdAt).getTime() - new Date(a.data.createdAt).getTime();
    });

    return sortedCombined;
  }
}
