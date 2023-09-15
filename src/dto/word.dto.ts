/* eslint-disable prettier/prettier */

import { IsNotEmpty, IsOptional, IsString } from "class-validator";


export class wordDto {
    @IsNotEmpty()
    @IsString()
    word : string;

    @IsNotEmpty()
    @IsString()
    translates : translate[];
}

class translate {
    @IsNotEmpty()
    @IsString()
    translate : string

    @IsNotEmpty()
    @IsString()
    @IsOptional()
    examples : example[];
}

class example {
    @IsString()
    sentence : string

    @IsString()
    sentenceTrans : string
}

