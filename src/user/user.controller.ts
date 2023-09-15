/* eslint-disable prettier/prettier */
import { Controller, Get, Req, UseGuards } from "@nestjs/common";
// import { AuthGuard } from "@nestjs/passport";
import { Request } from "express";
import { jwtAuthGuard } from './../auth/guards/index';

@Controller('users')
export class userController{
    // @UseGuards(AuthGuard("jwtAuth"))// using string in guards can make errors so we need to make exclusive class for that guard(jwtAuth)
    @UseGuards(jwtAuthGuard)
    @Get('dashboard')
    getDashboard(@Req() req : Request){
        return req.user;
    }
}