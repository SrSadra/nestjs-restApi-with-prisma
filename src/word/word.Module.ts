/* eslint-disable prettier/prettier */
import { wordController } from './word.Controller';
import { wordService } from './word.service';
import { Module } from "@nestjs/common";
import { JwtModule } from '@nestjs/jwt';

@Module({
    imports : [JwtModule],
    controllers : [wordController],
    providers : [wordService]
})
export class wordModule{
    
} 