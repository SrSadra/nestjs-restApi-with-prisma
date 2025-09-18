import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from "@nestjs/common";
import { profileDto } from '@app/shared/dto';
import { jwtAuthGuard } from '@app/shared/guards';
import { profileService } from "./profile.service";
import { UserReq } from "@app/shared/interfaces/UserReq.interface";


@Controller("profile")
export class profileController {
    constructor(private readonly profileSer : profileService){}

    // @UseGuards(jwtAuthGuard)
    // @Post("create/:id")
    // async createprofile(@Body() profileDt : profileDto , @Param("id") id : number){
    //     return await this.profileSer.createProfile(id , profileDt);
    // }

    @UseGuards(jwtAuthGuard)
    @Get("detail")
    async getProfile(@Req() req : UserReq){
        console.log(req.user);
        
        return await this.profileSer.getProfile(req.user.id);
    }



}