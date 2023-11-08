import { req } from '@nestjs/swagger';
/* eslint-disable prettier/prettier */
import { Controller, Get, Param, ParseUUIDPipe, Post, UseGuards } from "@nestjs/common";
import { ACGuard, UseRoles } from "nest-access-control";
import { managerService } from './manager.service';
import { jwtAuthGuard } from './../auth/guards/jwt.guard';
import { Roles } from "src/auth/enum/roles.enum";
import { Role } from "src/auth/decorators";
import { rolesGuard } from "src/auth/guards/roles.guard";
import { emailPipe } from "src/auth/pipes";
import {ApiParam} from "@nestjs/swagger"




@UseGuards(jwtAuthGuard) // we use these guard after controller so we controll-scope the guards
@UseGuards(rolesGuard)
@Controller("manager")
export class managerController {
    constructor(private readonly managerS : managerService){}

    
    // @UseRoles({
    //     possession : "any",
    //     action : "update",
    //     resource : "user"
    // })
    @Role(Roles.Manager)
    @Post("promote/:email")
    async promoteUser(@Param("email" , new emailPipe()) email : string){// this is temporal
        return await this.managerS.promoteUser(email);
    }

    // @UseGuards(ACGuard)

    // @UseRoles({
    //     resource : "admin",
    //     action: "read",
    //     possession : "any"
    // })

    @Role(Roles.Manager)
    @Get("admins")
    async getAdmins(){
        return await this.managerS.getAdmins();
    }


//     @UseRoles({
//         possession : "any",
//         action : "update",
//         resource : "admin"
//     })
    @Role(Roles.Manager)
    @Post("demote/:email")
    @ApiParam({
        required: true, description: "email of admin that will be demoted",
        type: String,
        name: 'email',
        example : "alex123@gmail.com"
    })
    async demoteAdmin(@Param("email" , new emailPipe()) email : string){
        return await this.managerS.demoteAdmin(email);
    }


}