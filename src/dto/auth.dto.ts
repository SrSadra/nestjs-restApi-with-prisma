/* eslint-disable prettier/prettier */

import { IsEmail,IsNotEmpty, IsString } from "class-validator";

export class dto {
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsNotEmpty()
    @IsString()
    password : string;

    // @IsNotEmpty()
    firstname : string;

    // @IsNotEmpty()
    lastname : string;
}