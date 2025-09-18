
import { Body, Controller, Get, HttpCode, HttpException, HttpStatus, Post, Req, Res, UseGuards } from "@nestjs/common";
import { dto } from "../../libs/shared/src/dto";
import { authService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';
import { Request, Response } from "express";
import { authLoginDto } from "@app/shared/dto/authLogin.dto";


@Controller()
export class authController {
    constructor(readonly authS: authService) { }


    // @UseGuards(AuthGuard("google"))
    // @Get("google/signup")
    // googleSignin(){
    //     console.log("here?");
    //     return {massage : "not authenicated..."};
    // }

    // @UseGuards(AuthGuard("google"))
    // @Get("google/redirect") // after authenticating user redirect here
    // async googleRedirect(@Req() req : Request){      // i cant find a solution for this :(

    //     // console.log("reqqq" + req.user.firstname);
    //     // return await this.authS.jwtSign(req.user.id , req.user.id);
    //     return {msg : "ok"};
    // }



    @Post("signup")
    async signUp(@Body() dt: dto
    ) {
        const user = await this.authS.signup(dt, 0);
        return { msg: "user created", data: user };
    }



    @Post("login")
    async signIn(
        @Body() dt: authLoginDto,
        @Res({ passthrough: true }) res: Response
    ) {
        let cookie;
        try {
        cookie = await this.authS.signIn(dt);
        console.log(cookie);
        res.cookie("cookieSession", cookie, {
            maxAge: (60 * 60 * 10000 * 24),
            httpOnly: true,
            //  sameSite: "strict"
        });
        return { token: cookie };
        } catch (err) {
            res.status(err.getStatus()).json({ message: err });
        }

    }

}