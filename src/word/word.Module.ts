/* eslint-disable prettier/prettier */
import { wordController } from './word.Controller';
import { wordService } from './word.service';
import { Module } from "@nestjs/common";

@Module({
    imports : [],
    controllers : [wordController],
    providers : [wordService]
})
export class wordModule{
    
} 