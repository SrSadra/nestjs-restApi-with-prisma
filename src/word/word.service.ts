/* eslint-disable prettier/prettier */
import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import {  wordDto } from "@app/shared/dto";
// import { Status} from '@prisma/client'; // use npx prisma generate to access models and enums inside prisma as type
// import { LoggerService } from './../logger/logger.service';
import { Request , Response } from "express";
import { InjectRepository } from "@nestjs/typeorm";
import { UserEntity } from "@app/shared/typeorm/entities/User";
import { ILike, MetadataAlreadyExistsError, Repository } from "typeorm";
import { Profile } from "@app/shared/typeorm/entities/Profile";
import { RequestedWordEntity } from "@app/shared/typeorm/entities/RequestedWord";
import { TranslateEntity } from "@app/shared/typeorm/entities/Translate";
import { ExampleEntity } from "@app/shared/typeorm/entities/Example";
import { wordRepository } from "@app/shared/interfaces/repos/word.repository";
import { PaginationDto } from "@app/shared/dto/pagination.dto";
// import { Status } from "@prisma/client";

@Injectable()
export class wordService {
    constructor(
      @InjectRepository(Profile) private readonly profileRep : Repository<Profile>,
      @InjectRepository(RequestedWordEntity) private readonly reqWordRep : Repository<RequestedWordEntity>,
      private readonly wordRep : wordRepository
      // , private readonly LoggerSer : LoggerService
      ){}

    async requestWord(newword : wordDto , userId : number): Promise<boolean>{
      const { word, phonetic, translates , category} = newword;
      console.log(word , phonetic , translates , userId);
      
      // Get profile
      const profile = await this.profileRep.findOne({
        where: { user: { id: userId } },
        relations: ['user'],
      });
      console.log(profile);
      
      const foundedWord = await this.wordRep.findByCondition({where : {word: word, category}});
      if (foundedWord) throw new ForbiddenException("Word already exists");
      if (!profile) throw new NotFoundException('Profile not found');

      // Build TranslateEntity array with nested ExampleEntity[]
      const translateEntities = translates.map(t => {
        const translate = new TranslateEntity();
        translate.translate = t.translate;

        if (t.examples && t.examples.length > 0) {
          translate.examples = t.examples.map(e => {
            const example = new ExampleEntity();
            example.sentence = e.example;
            example.sentenceTrans = e.exampleTranslate;
            return example;
          });
        }

        return translate;
      });

      // Create requested word entity
      const requestedWord = this.reqWordRep.create({
        word,
        phonetic,
        category,
        requestedBy: profile,
        translates: translateEntities,
        status: 'pending',
      });

      console.log(requestedWord);
      

      // Save the whole structure
      await this.reqWordRep.save(requestedWord); // cascades should be enabled

      return true;
  }

  async getPaginatedWords(
    paginationDto : PaginationDto
  ) {
    let {page , limit , search , category} =  paginationDto;
    page = page ?? 1;
    limit = limit ?? 10;
    search = search ?? "";
    category = category ?? "";
    const skip = (page - 1) * limit;
    console.log("limit", limit);
    
  
    // Build dynamic where clause
    const where: any = {};
  
    if (search && search.trim()) {
      where.word = ILike(`%${search.trim()}%`);
    }
  
    if (category && category.trim()) {
      where.category = category;
    }
  
    const [data, total] = await this.wordRep.findandcount(where, skip , limit);
    const totalPages = Math.ceil(total / limit);
  
    return {
      data,
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };
  }


  async getLatestWords(take: number = 10 ){
    return await this.wordRep.findLatestNWords(take);
  }

    // async getWord(word : string , req : Request , res : Response){
    //   const reqword = await this.prisma.words.findFirst({
    //     where : {
    //       word : {
    //         word
    //       },
    //       status : Status.ACEPTED
    //     }
    //   });
    //   if (reqword){
    //     const findword = await this.prisma.word.findFirst({
    //       where : {
    //         id : reqword.id
    //       }
    //     })      
    //     // await this.LoggerSer.getInfo(req ,res);
    //     console.log(findword);
    //     return findword;
    //   }
    //   // if (!findword){
    //     const massage = "can not find!";
    //     // await this.LoggerSer.getError(req ,res , massage);
    //     // throw new Error(massage);
    //   // }

    // }

}


