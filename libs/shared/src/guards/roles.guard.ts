/* eslint-disable prettier/prettier */
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { prismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';



@Injectable()
export class rolesGuard implements CanActivate {
    constructor(private reflector : Reflector ,private jwtService: JwtService , private config : ConfigService , private prisma : prismaService){}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        try{
            const roles = this.reflector.get<string[]>("roles" , context.getHandler()) // it gets allowed rolls from header
            const request = context.switchToHttp().getRequest();
            const token = this.extractTokenFromHeader(request);
            if (!token){
                throw new UnauthorizedException();
            }
            const payload: {id: number , email : string} = await this.jwtService.verify(
                token , 
                {
                    secret : this.config.get("JWT_SECRET")
                }
            )
            const user = await this.prisma.user.findFirst({
                where : {
                    email : payload.email
                }
            });
            if (roles.includes(user.role)){
                console.log("can go");
                
                return true
            }
        }catch (err){
            throw new UnauthorizedException();
        }
        return false;
    }


    private extractTokenFromHeader(request: Request): string | undefined {
        const auth : string | string[] = request.headers?.authorization;
        let [type , token] = ["", ""];
        if (auth){
            [type, token] = auth.split(' ') ?? []; // authorization can have another name
        }
        return type === 'Bearer' ? token : undefined;
    }
}