/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Req, Res, UseGuards  } from "@nestjs/common";
// import { AuthGuard } from "@nestjs/passport";
import { Request, Response } from "express";
import { jwtAuthGuard } from '../../libs/shared/src/guards/index';
import { userService } from './user.service';
import {ApiOperation , ApiResponse , ApiBody} from "@nestjs/swagger"
import { dto, updateDto } from '../../libs/shared/src/dto/auth.dto';

@Controller('user')
export class userController{
    constructor(private readonly userSer : userService){}
    // @UseGuards(AuthGuard("jwtAuth"))// using string in guards can make errors so we need to make exclusive class for that guard(jwtAuth)
    @UseGuards(jwtAuthGuard)
    @Get('dashboard')
    getDashboard(@Req() req : Request){
        return req.user;//need word
    }


    @Put("updatedetail/:id")
    @ApiOperation({
        summary : "update user detail by user or admins?",
    })
    @ApiResponse({
        status : "2XX", 
        description : "user info updated"
    })
    @ApiResponse({
        status : 403,
        description : "user info has been taken (forbidden)"
    })
    @ApiResponse({
        status : "4XX",
        description : "can not get data from db"
    })
    @ApiBody({
        type : updateDto ,
        description : "user desired updating field(s)",
    })
    async updateUser(@Body() dt : updateDto , @Param("id" , ParseIntPipe) id : number){
        await this.userSer.updateUser(id , dt);
    }

    @Delete("delete/:id")
    async deleteUser(@Param("id" , ParseIntPipe) id : number){
        return await this.userSer.deleteUser(id);
    }


    @Get("user/:id") // mysql
    // @UseInterceptors(CacheInterceptor) // another way to use cahcing . this will send us same response using cache & not processing service at all (but for graphql it will not work)
    // @CacheTTL(100) // this is optional 
    async getUser(@Param("id") id : number){
        return await this.userSer.getUser(id);
    }

    @Post("logout")
    logOut(@Res({passthrough: true}) res : Response){
        res.cookie("cookieSession" , "" , {expires : new Date(Date.now())});
    }
}