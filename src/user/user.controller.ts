import { dto, updateDto } from './../dto/auth.dto';
/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Put, Req, UseGuards, UseInterceptors  } from "@nestjs/common";
// import { AuthGuard } from "@nestjs/passport";
import { Request } from "express";
import { jwtAuthGuard } from './../auth/guards/index';
import { userService } from './user.service';
import {ApiOperation , ApiResponse , ApiBody} from "@nestjs/swagger"
import { CacheTTL , CacheInterceptor } from '@nestjs/cache-manager';

@Controller('users')
export class userController{
    constructor(private readonly userSer : userService){}
    // @UseGuards(AuthGuard("jwtAuth"))// using string in guards can make errors so we need to make exclusive class for that guard(jwtAuth)
    @UseGuards(jwtAuthGuard)
    @Get('dashboard')
    getDashboard(@Req() req : Request){
        return req.user;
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
}