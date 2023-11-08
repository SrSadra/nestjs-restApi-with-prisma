/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import { Status } from '@prisma/client';
import { prismaService } from './../prisma/prisma.service';

@Injectable()
export class adminService {
    constructor(private readonly prismaS : prismaService){}

    async getRequestedWords(){
        const words = await this.prismaS.requestWord.findMany();
        console.log(words);
    }

    async acceptWord(wordId : number){
        // const findWord = await this.prisma.requestWord.findFirst({
        //   where : {
        //     word 
        //   }
        // }
        // )
        const findWord = await this.prismaS.requestWord.update({
          where : {
            wordId : wordId
          },
          data : {
            status : Status.ACEPTED
          }
        })
        return findWord;
      }

    //   @UseGuards(jwtAuthGuard , ACGuard) // acguard is for using rbac strategy we have
    //   @Delete()
    //   @UseRoles({
    //       possession : "any", // delete "any" of words
    //       action : "delete",
    //       resource : "word" // it refrence to rbac-policy that we created
    //   })
    async deleteWord(wordId : number){
      const findWord = await this.prismaS.requestWord.delete({
        where : {
          wordId : wordId
        }
      })
      return findWord;
    }

    async getUsers(){
        const users = await this.prismaS.user.findMany();
        return users;
    }
}