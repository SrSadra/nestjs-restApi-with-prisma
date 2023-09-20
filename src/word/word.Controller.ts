/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Post, Request, UseGuards } from "@nestjs/common";
import { ACGuard, UseRoles } from "nest-access-control";
import { wordDto } from "src/dto";
import { jwtAuthGuard, payloadGuard } from './../auth/guards/index'
// import { Request } from 'express';
import { wordService } from './word.service';




@Controller()
export class wordController {
    constructor(private readonly wordSer : wordService){}
    
    @Get()
    getAllWords(){

    }

    @UseGuards(jwtAuthGuard)
    @Post("requestword")
    async requestWord(@Body() newword : wordDto , @Request() req){
        console.log(req);
        return await this.wordSer.requestWord(newword , req.user.id);
    }

    @UseGuards(jwtAuthGuard , ACGuard)
    @Post()
    @UseRoles({
        possession : "any",
        action : "create",
        resource : "word"
    })
    createWord(){

    }


    @UseGuards(jwtAuthGuard , ACGuard) // acguard is for using rbac strategy we have
    @Delete()
    @UseRoles({
        possession : "any", // delete "any" of words
        action : "delete",
        resource : "word" // it refrence to rbac-policy that we created
    })
    deleteWord(){
        
    }
    
}