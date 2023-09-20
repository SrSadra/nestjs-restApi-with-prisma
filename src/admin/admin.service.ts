import { prismaService } from './../prisma/prisma.service';
/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";


@Injectable()
export class adminService {
    constructor(private readonly prismaS : prismaService){}

    async getRequestedWords(){
        const words = await this.prismaS.requestWord.findMany();
        console.log(words);
    }

    async getUsers(){
        const users = await this.prismaS.user.findMany();
        return users;
    }
}