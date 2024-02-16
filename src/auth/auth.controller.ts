/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Body, Controller, Get, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { dto } from "../../src/dto";
import { authService } from './auth.service';


@Controller("auth")
export class authController{
    constructor(readonly authS : authService){}


    @Post("signup")
    async signUp(@Body()dt : dto ){
        return await this.authS.signup(dt);
    }


    // @HttpCode(HttpStatus.OK)
    @Post("signin")
    async signIn(@Body() dt : dto){
        return await this.authS.signIn(dt);
    }

}