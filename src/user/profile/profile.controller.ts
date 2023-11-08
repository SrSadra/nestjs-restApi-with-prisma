/* eslint-disable prettier/prettier */
import { Body, Controller, Param, Post, Request, UseGuards } from "@nestjs/common";
import { profileDto } from 'src/dto';
import { jwtAuthGuard } from 'src/auth/guards';
import { profileService } from "./profile.service";


@Controller("profile")
export class profileController {
    constructor(private readonly profileSer : profileService){}

    @UseGuards(jwtAuthGuard)
    @Post("create/:id")
    async createprofile(@Body() profileDt : profileDto , @Param("id") id : number){
        return await this.profileSer.createProfile(id , profileDt);
    }
}