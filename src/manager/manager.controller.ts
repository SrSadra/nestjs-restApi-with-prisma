import { Roles } from './../auth/enum/roles.enum';
/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Post } from "@nestjs/common";
import { UseRoles } from "nest-access-control";
import { managerService } from './manager.service';


@Controller("manager")
export class managerController {
    constructor(private managerS : managerService){}

    @UseRoles({
        possession : "any",
        action : "update",
        resource : "users"
    })
    @Post("promote")
    async promoteUser(@Body("email") email : string){// this is temporal
        return await this.managerS.promoteUser(email);
    }

    @Get("admins")
    async getAdmins(){
        return await this.managerS.getAdmins();
    }
}