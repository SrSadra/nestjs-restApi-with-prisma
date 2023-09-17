/* eslint-disable prettier/prettier */
import { ConfigService } from '@nestjs/config';
import { ForbiddenException, Injectable } from "@nestjs/common";
import { dto } from 'src/dto';
import { prismaService } from './../prisma/prisma.service';
import * as bcrypt from "bcrypt"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { JwtService } from '@nestjs/jwt';



@Injectable()// we use this injectable to import other services in this class constructor
export class authService{
    // config: ConfigService;
    constructor(private readonly prisma : prismaService , private readonly jwt : JwtService , private readonly config : ConfigService){}

    async signup(dto : dto){// if we dont use try catch it will give us internal error that is not good error handling . (for exm if user try to make same acount twice)
        let user: any;
        try {
            const password = dto.password;
            const size: number = Number(this.config.get("SALT_PASSWORD"));
            console.log(typeof size);
            // const salt:string = await bcrypt.genSalt(size);
            // console.log(salt);
            const hash = await bcrypt.hash(password , size);
            const data =  {
                email : dto.email,
                password : hash,
                firstname : dto.firstname,
                lastname : dto.lastname
            }
            // if (dto.firstname != ''){
            //     data.firstname = dto.firstname;
            // }
            // if (dto.lastname != ''){
            //     data.lastname = dto.lastname;
            // }
            user = await this.prisma.user.create({
                data : {
                    email : data.email , 
                    passwrod : data.password,
                    firstname : data.firstname,
                    lastname : data.lastname 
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


        

        return this.jwtSign(user.email , user.id);
    }

    async signIn(dt: dto){
        const user = await this.prisma.user.findFirst({
            where : {
                email : dt.email
            }
        });
        if (!user){
            throw new ForbiddenException("credential incorrect");
        }

        const result = bcrypt.compare(dt.password , user.passwrod);
        if (!result){
            throw new ForbiddenException("Password incorrect");
        }

        return this.jwtSign(user.email , user.id);
    }


    async jwtSign(email : string , userId : number): Promise<string>{
        const payload = {id : userId , email}//id sub
        return await this.jwt.signAsync(payload ,{
            expiresIn : '60m',
            secret : this.config.get("JWT_SECRET")
        });
    }
}