import { prismaService } from './../prisma/prisma.service';
/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import { dto, wordDto } from "src/dto";



@Injectable()
export class wordService {
    constructor(private readonly prisma : prismaService){}

    async requestWord(word : wordDto){
        // const newWord = await this.prisma.word.create({
        //     data: {
        //         word : word.word,
        //     }
        // })
        // const translate = await this.prisma.translate.create({
        //     data : {
        //         translate : 
        //     }
        // })
        // const result = await this.prisma.requestWord.create(
        //     {
        //         data:{
                    
        //         }
        //     }
        // )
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