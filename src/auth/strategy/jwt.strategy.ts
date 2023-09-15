/* eslint-disable prettier/prettier */
import { ConfigService } from '@nestjs/config';
import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import {ExtractJwt, Strategy} from "passport-jwt";
import { prismaService } from './../../prisma/prisma.service';

// we use this strategy (jwt-passport strategy) to ensure that our user is valid (authorization)

@Injectable()// we use this decorator to use other services in our file/class (here is config service)
export class jwtStrategy extends PassportStrategy(Strategy 
    , "jwtAuth" // if you dont put this string it will automaticly name it jwt from Strategy input . We use this name for addGuard decorator in other request controllers (like user controller here)
    ) {
    // private prisma : prismaService;
    constructor(config : ConfigService , private prisma : prismaService){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey : config.get("JWT_SECRET")
        })
    }

    async validate(payload : any){ // this guard checks the token and gives us the decoded data
        // console.log(payload.id);
        
        // return payload; // this return payload as part of request to request handler


        const user = await this.prisma.user.findFirst({
            where : {
                email : payload.email
            }
        })
        delete user.passwrod;
        return user;
    }
}