/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import {  wordDto } from "src/dto";
import { Status} from '@prisma/client'; // use npx prisma generate to access models and enums inside prisma as type
import { prismaService } from './../prisma/prisma.service';


@Injectable()
export class wordService {
    constructor(private readonly prisma : prismaService){}

    async requestWord(newword : wordDto , userId : number): Promise<boolean>{
      console.log(userId);
        const requestedWord = await this.prisma.requestWord.create({
            data: {
              word: {
                create: {
                  word: newword.word,
                  translates: {
                    create: newword.translates.map((tmp_translate) => ({
                      translate: tmp_translate.translate,
                      examples: {
                        create: tmp_translate.examples?.map((example) => ({
                          sentence: example.sentence,
                          translateSentence: example.sentenceTrans,
                        })),
                      },
                    })),
                  },
                },
              },
              creator: {
                connect: { id: userId },
              },
              status: Status.PENDING
            },
          });
        console.log(requestedWord);
        return true;
    }

    async getWord(word : string){
      const findword = await this.prisma.requestWord.findFirst({
        where : {
          word : {
            word
          },
          status : Status.ACEPTED
        }
      })
      if (!findword){
        throw new Error("can not find!");
      }
      return findword;
    }

}


