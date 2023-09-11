/* eslint-disable prettier/prettier */
import { ConfigService } from '@nestjs/config';
import { ForbiddenException, Injectable } from "@nestjs/common";
import { dto } from 'src/dto';
import { prismaService } from './../prisma/prisma.service';
import * as bcrypt from "bcrypt"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";



@Injectable()// we use this injectable to import other services in this class constructor
export class authService{
    private config: ConfigService;
    constructor(private readonly prisma : prismaService){}

    async signup(dto : dto){// if we dont use try catch it will give us internal error that is not good error handling . (for exm if user try to make same acount twice)
        let user: any;
        try {
            const password = dto.password;
            const salt = this.config.get("SALT_PASSWORD");
            const hash = await bcrypt.hash(password , salt);
            user = await this.prisma.user.create({
                data: {
                    email : dto.email,
                    passwrod : hash
                }
            })
        }catch(error){
            if (error instanceof PrismaClientKnownRequestError){
                if (error.code == 'P2002'){
                    throw new ForbiddenException("credential has taken");
                }
            }
            throw error;
        }


        

        return user;
    }

}