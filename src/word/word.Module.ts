/* eslint-disable prettier/prettier */
import { wordController } from './word.Controller';
import { wordService } from './word.service';
import { Module } from "@nestjs/common";
import { LoggerModule } from 'src/logger/logger.module';

@Module({
    imports : [LoggerModule],
    controllers : [wordController],
    providers : [wordService]
})
export class wordModule{
    
} 