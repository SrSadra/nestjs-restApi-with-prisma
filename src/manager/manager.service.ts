/* eslint-disable prettier/prettier */
import { ForbiddenException, Injectable } from "@nestjs/common";
import { Roles } from "src/auth/enum/roles.enum";
import { prismaService } from "src/prisma/prisma.service";



@Injectable()
export class managerService {
    constructor(private readonly prisma : prismaService){}

    async promoteUser(email : string){ // this is temporaly
        try{
            const user = await this.prisma.user.findUnique({
                where : {
                    email
                }
            });
            if (!user){
                throw new ForbiddenException("user doesnt exist");
            }
            const updatedUser = await this.prisma.user.update({
                where : {
                    email
                },
                data : {
                    role : Roles.Admin
                }
            })
            return updatedUser;

        }catch(err){
            throw new ForbiddenException("user doesnt exist");
        }

    }

    async getAdmins(){
        const admins = await this.prisma.user.findMany({
            where : {
                role : Roles.Admin
            }
        });
        return admins; 
    }

    async demoteAdmin(email : string){
        try{
            const admin = await this.prisma.user.findUnique({
                where: {
                    email
                }
            });
            if (!admin){
                throw new ForbiddenException("user doesnt exist");
            }
            const updatedUser = await this.prisma.user.update({
                where: {
                    email
                },
                data : {
                    role : Roles.User
                }
                
            })
            return updatedUser;
        }catch(err){
            throw new ForbiddenException("user doesnt exist")
        }

    }
}
