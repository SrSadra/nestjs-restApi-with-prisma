/* eslint-disable prettier/prettier */
import { Inject, Injectable } from "@nestjs/common";
import { Status } from '@prisma/client';
import { prismaService } from './../prisma/prisma.service';
import {CACHE_MANAGER } from "@nestjs/cache-manager"
import {Cache} from "cache-manager"

@Injectable()
export class adminService {
    constructor(private readonly prismaS : prismaService
       , @Inject(CACHE_MANAGER) private readonly cacheManager : Cache
       ){}

    async getRequestedWords(){
        const words = await this.prismaS.words.findMany();
        this.cacheManager.set("request-words" , words , 10); // third arg is ttl 
        const words2 = this.cacheManager.get("request-words");
        console.log(words2);
        this.cacheManager.del("request-words");
        console.log(words);
    }

    async acceptWord(wordId : number){
        // const findWord = await this.prisma.requestWord.findFirst({
        //   where : {
        //     word 
        //   }
        // }
        // )
        // const findWord = await this.prismaS.words.update({
        //   where : {
        //     wordId : wordId
        //   },
        //   data : {
        //     status : Status.ACEPTED,
        //     accpetedBy : 
        //   }
        // })
        // //delete
        // return findWord;
      }

    //   @UseGuards(jwtAuthGuard , ACGuard) // acguard is for using rbac strategy we have
    //   @Delete()
    //   @UseRoles({
    //       possession : "any", // delete "any" of words
    //       action : "delete",
    //       resource : "word" // it refrence to rbac-policy that we created
    //   })
    async deleteWord(wordId : number){
      const findWord = await this.prismaS.words.delete({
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