import { googleGuard } from './guards/google.guard';
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Body, Controller, Get, HttpCode, HttpStatus, Post, UseGuards } from "@nestjs/common";
import { dto } from "../../src/dto";
import { authService } from './auth.service';


@Controller("auth")
export class authController{
    constructor(readonly authS : authService){}


    @UseGuards(googleGuard)
    @Get("google/signup")
    googleSignup(){
        console.log("here?");
        return {massage : "not authenicated..."};
    }

    @UseGuards(googleGuard)
    @Get("google/redirect") // after authenticating user redirect here
    googleRedirect(){        
        // return this.authS.jwtSign()
        return {msg : "ok"};
    }



    @Post("signup")
    async signUp(@Body()dt : dto ){
        return await this.authS.signup(dt , 0);
    }



    // @HttpCode(HttpStatus.OK)
    @Post("signin")
    async signIn(@Body() dt : dto){
        return await this.authS.signIn(dt);
    }

}