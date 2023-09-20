import { adminService } from './admin.service';
/* eslint-disable prettier/prettier */
import { Controller, Get } from "@nestjs/common";
import { UseRoles } from "nest-access-control";


@Controller()
export class adminControler {
    constructor(private readonly adminS : adminService){}

    @UseRoles({
        possession : "any",
        action : "read",
        resource : "words"
    })
    @Get("/requestedword")
    requestedWord(){
        return this.adminS.getRequestedWords();
    }

    @Get("/users")
    async getUsers(){
        return await this.adminS.getUsers();
    }
}