import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Passport } from 'passport';
import {Profile, Strategy } from "passport-google-oauth20"
import { authService } from '../auth.service';

@Injectable()
export class googleStrategy extends PassportStrategy(Strategy , "google") {
    constructor(configService : ConfigService ,@Inject("auth_service") private readonly authSer : authService){
        super({ // in inherited constructor we define cliendId ,.. (remember attrbute names and its small capital letters is important)
            clientID : configService.get("CLIENTID"), // remember clientID capital small letters...
            clientSecret : configService.get("CLIENTSECRET"),
            scope : ["profile" , "email"],
            callbackURL : configService.get("CALLBACKURL") // url after sucsesfully authenticate user
        })
    }

    async validate(accesToken : string , refreshToken : string , profile : Profile){ // in profile is all e need about user that e set in google site
        console.log(accesToken);
        // console.log("prof" , profile);
        const user = await this.authSer.validateUser({email : profile.emails[0].value , name : profile.name.givenName});
        console.log(user);
        return user || null;
    }
}