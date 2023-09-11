/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Post } from "@nestjs/common";
import { dto } from "src/dto";
import { authService } from './auth.service';


@Controller({})
export class authController{
    constructor(readonly authS : authService){}

    @Get()
    mainPage(){
        
    }

    @Post("signup")
    signUp(@Body()dt : dto ){
        return this.authS.signup(dt);
    }

    @Post("signin")
    signIn(){
        
    }

}