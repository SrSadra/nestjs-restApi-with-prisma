/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Post, Query, Req, Res, UseGuards, UseInterceptors } from "@nestjs/common";
// import { ACGuard, UseRoles } from "nest-access-control";
import { wordDto } from "../../libs/shared/src/dto";
import { jwtAuthGuard } from '../../libs/shared/src/guards/index'
// import { Request } from 'express';
import { wordService } from './word.service';
import {ApiCreatedResponse  , ApiTags , ApiResponse , ApiOperation , ApiBody  } from "@nestjs/swagger"
import { Request, Response } from "express";
import { CacheInterceptor, CacheTTL } from "@nestjs/cache-manager";
import { UserReq } from "@app/shared/interfaces/UserReq.interface";
import { PaginationDto } from "@app/shared/dto/pagination.dto";

interface findWord { // temporary
    name : string,
}


// @ApiTags("words route")
@Controller("words")
export class wordController {
    constructor(private readonly wordSer : wordService){}
    
    @Get()
    async getAllWords(@Query() pagination: PaginationDto){
        console.log("injo");
        return await this.wordSer.getPaginatedWords(pagination);
    }


    @Get("latest")
    async getLatestWords(){
        return await this.wordSer.getLatestWords();
    }

    @UseGuards(jwtAuthGuard)
    @Post("new")
    // @ApiCreatedResponse({
    //     description : "if new word can be succsessfuly requested it gives us true otherwise false",
    //     type : Boolean
    // })
    // @ApiResponse({
    //     status : "4XX",
    //     description : "failure in connecting to db or bad request"
    // })
    // @ApiOperation({
    //     summary : "users can create new word and translation and the request will be controlled by admins"
    // })
    // @ApiBody({
    //     type : wordDto,
    //     description : "requested word and its translation/s"
    // })
    async requestWord(@Body() newword : wordDto , @Req() req: UserReq){
        // console.log(req);
        return await this.wordSer.requestWord(newword , req.user.id);
    }



    // @UseInterceptors(CacheInterceptor)
    // @CacheTTL(3600)
    @Get("dictionary/word")
    async getWord(@Query() query : findWord , @Req() req : Request , @Res() res : Response){
        // console.log(query.name);
        return await this.wordSer.getWord(query.name , req , res);
    }



    
}