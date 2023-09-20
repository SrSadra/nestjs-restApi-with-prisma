/* eslint-disable prettier/prettier */
import { Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { ACGuard, UseRoles } from "nest-access-control";
import { managerService } from './manager.service';
import { jwtAuthGuard } from './../auth/guards/jwt.guard';




// @UseGuards(jwtAuthGuard) // we use these guard after controller so we controll-scope the guards
@Controller("manager")
export class managerController {
    constructor(private managerS : managerService){}

    
    @UseRoles({
        possession : "any",
        action : "update",
        resource : "user"
    })
    @Post("promote/:email")
    async promoteUser(@Param("email") email : string){// this is temporal
        return await this.managerS.promoteUser(email);
    }

    @UseGuards(jwtAuthGuard, ACGuard)
    @UseRoles({
        possession: "any",
        action : "read",
        resource : "admin"
    })
    @Get("admins")
    async getAdmins(){
        console.log("asdd");
        return await this.managerS.getAdmins();
    }


    @UseRoles({
        possession : "any",
        action : "update",
        resource : "admin"
    })
    @Post("demote/:email")
    async demoteAdmin(@Param("email") email : string){
        return await this.managerS.demoteAdmin(email);
    }
}