import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { BaseAbstractRepository } from "../base/base.abstract.repository";
import { WordEntity } from "@app/shared/typeorm/entities/Word";

@Injectable()
export class wordRepository extends BaseAbstractRepository<WordEntity> {
    constructor(@InjectRepository(WordEntity) private readonly wordRep : Repository<WordEntity>){
            super(wordRep);
        }

    async findandcount(where : any, skip: number , limit: number){
        return await this.wordRep.findAndCount({
            where,
            relations: {
              translates: true,
              submittedBy: true,
            },
            order: {
              createdAt: "DESC",
            },
            skip,
            take: limit,
          });
    }

    async findLatestNWords(take: number){
      const res = await this.wordRep
          .createQueryBuilder('word')
          .leftJoin('word.translates', 'translates')
          .leftJoin('word.submittedBy', 'profile')
          .addSelect(['translates.translate', 'profile.username'])
          .orderBy('word.createdAt', 'DESC')
          .take(take)
          .getMany();
        return res;
    }


    // async getProfileByUsername(username: string): Promise<ProfileEntity> {
    //     const profile = await this.profileRep
    //           .createQueryBuilder('profile')
    //           .leftJoinAndSelect('profile.user', 'user') 
    //           .where('user.username = :username', { username })
    //           .getOne();
        
    //     return profile;
    // }
}