import { OmitType, PartialType } from "@nestjs/mapped-types";
import {ApiProperty} from "@nestjs/swagger"
import { IsNotEmpty, IsOptional, IsString } from "class-validator";


class example {
    @IsString()
    example : string

    @IsString()
    exampleTranslate : string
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

    @IsString()
    phonetic : string;

    @IsString()
    category : string;
}


export class updateWord extends PartialType(OmitType(wordDto , ["word"])){} // omit type will create class that all props are annotated with optinal but remove the properti in array