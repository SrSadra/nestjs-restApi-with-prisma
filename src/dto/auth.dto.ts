/* eslint-disable prettier/prettier */
import {ApiProperty} from "@nestjs/swagger"
import { IsEmail,IsNotEmpty, IsString } from "class-validator";

export class dto {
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


    @ApiProperty({
        name : "firstname",
        example : "alex",
        description : "this is optional",
        type : String
    })
    // @IsNotEmpty()
    firstname? : string;


    @ApiProperty({
        name : "lastname",
        example : "sar",
        description : "this is optional",
        type : String
    })
    // @IsNotEmpty()
    lastname? : string;
}

export class updateDto{
    @ApiProperty({required : false , example : "alex1212@gmail.com"})
    @IsEmail()
    email?: string;


    @ApiProperty({required : false})
    password? : string;


    @ApiProperty({required : false , example : "alexis"})
    firstname? : string;


    @ApiProperty({required : false})
    lastname? : string;
}