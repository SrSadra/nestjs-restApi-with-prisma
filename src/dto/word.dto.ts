/* eslint-disable prettier/prettier */

import { IsNotEmpty, IsOptional, IsString } from "class-validator";


export class wordDto {
    @IsNotEmpty({message : "word should not be empty"})
    @IsString()
    word : string;

    @IsNotEmpty()
    translates : translate[];
}

class translate {
    @IsNotEmpty()
    @IsString()
    translate : string

    @IsOptional()
    examples : example[];
}

class example {
    @IsString()
    sentence : string

    @IsString()
    sentenceTrans : string
}

