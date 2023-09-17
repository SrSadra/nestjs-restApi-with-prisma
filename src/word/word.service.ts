/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import {  wordDto } from "src/dto";
import { Status , Word } from '@prisma/client'; // use npx prisma generate to access models and enums inside prisma as type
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
}



// async createWordWithTranslation(wordDto: WordDto): Promise<Word> {
//     // Create the word
//     const word = await this.prisma.word.create({
//       data: {
//         word: wordDto.word,
//       },
//     });

//     // Create the translation associated with the word
//     await this.prisma.translate.create({
//       data: {
//         translate: wordDto.translation,
//         wordId: word.id,
//       },
//     });

//     return word;
//   }
// }