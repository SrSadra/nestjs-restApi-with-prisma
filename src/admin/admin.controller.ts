/* eslint-disable prettier/prettier */
import { Controller, Get, Param, ParseIntPipe, Put, UseGuards } from "@nestjs/common";
// import { UseRoles } from "nest-access-control";
import { rolesGuard } from 'src/auth/guards/roles.guard';
import { adminService } from './admin.service';
import {ApiResponse} from "@nestjs/swagger"

@Controller()
export class adminControler {
    constructor(private readonly adminS : adminService){}

    // @UseRoles({
    //     possession : "any",
    //     action : "read",
    //     resource : "words"
    // })
    @UseGuards(rolesGuard)
    @Get("/requestedword")
    requestedWord(){
        return this.adminS.getRequestedWords();
    }

        // @UseGuards(jwtAuthGuard , ACGuard)
    
        // @UseRoles({
        //     possession : "any",
        //     action : "create",
        //     resource : "word"
        // })
    @Put("requestword/accept/:wordId")
    async acceptWord(@Param("wordId" , new ParseIntPipe()) wordId : number){
        // const {user} = 
        return await this.adminS.acceptWord(wordId ,);
    }


    @ApiResponse({
        description : "list of all users",
        schema : {
            type : "array",
            items : {
                type : "object",
                properties : {
                    id : {
                        type : "integer",
                        description : "this is user unique id",
                        example : "12"
                    },
                    
                }
            }
        }
    })
    @Get("/users")
    async getUsers(){
        return await this.adminS.getUsers();
    }
}