/* eslint-disable prettier/prettier */
import {ApiProperty} from "@nestjs/swagger"
import { IsNotEmpty, IsOptional, IsString } from "class-validator";


class example {
    @IsString()
    sentence : string

    @IsString()
    sentenceTrans : string
}

class translate {
    @ApiProperty({
        description : "translate of that word in string",
        type : String,
        example : "bordan"
    })
    @IsNotEmpty()
    @IsString()
    translate : string


    @ApiProperty({
        description : "some sentence for that translation in schema",
        type : [example]
    })
    @IsOptional()
    examples : example[];
}


export class wordDto {
    @ApiProperty({
        description : "Main Word that should be translated",
        example : "schaffen",
        type : String
    })
    @IsNotEmpty({message : "word should not be empty"})
    @IsString()
    word : string;


    @ApiProperty({
        description : "translate of that word in schema",
        type : [translate]
    })
    @IsNotEmpty()
    translates : translate[];
}