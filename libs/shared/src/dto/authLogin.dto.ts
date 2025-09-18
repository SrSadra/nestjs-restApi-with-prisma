/* eslint-disable prettier/prettier */
import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class authLoginDto {
        @ApiProperty({
            name : "email",
            
            example : "example@gamil.com",
            type : String
        })
        @IsEmail()
        @IsNotEmpty()
        email: string;
    
    
        @ApiProperty({
            name : "password",
            example : "123123s12sop131!S@#!S#!s1",
            description : "note that password is being saved as hash",
            type : String
        })
        @IsNotEmpty()
        @IsString()
        password : string;
}