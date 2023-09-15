/* eslint-disable prettier/prettier */
import { Controller, Delete, Get, Post, UseGuards } from "@nestjs/common";
import { ACGuard, UseRoles } from "nest-access-control";
import { wordDto } from "src/dto";
import { jwtAuthGuard } from './../auth/guards/jwt.guard';

@Controller()
export class wordController {

    @Get()
    getAllWords(){

    }

    @UseGuards(jwtAuthGuard)
    @Post()
    requestWord(word : wordDto){
        
    }

    @UseGuards(jwtAuthGuard)
    @Post()
    createWord(){

    }


    @UseGuards(jwtAuthGuard , ACGuard)
    @Delete()
    @UseRoles({
        possession : "any", // delete "any" of words
        action : "delete",
        resource : "delete-word" // it refrence to rbac-policy that we created
    })
    deleteWord(){

    }
    
}