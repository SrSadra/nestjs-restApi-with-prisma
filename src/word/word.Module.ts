/* eslint-disable prettier/prettier */
import { wordController } from './word.Controller';
import { wordService } from './word.service';
import { Module } from "@nestjs/common";
import { JwtService } from '@nestjs/jwt';

@Module({
    imports : [JwtService],
    controllers : [wordController],
    providers : [wordService]
})
export class wordModule{
    
} 