/* eslint-disable prettier/prettier */
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name : "profiles"})
export class Profile {
    @PrimaryGeneratedColumn()
    id : number;
    
    @Column({type:"boolean" , default : true})
    isEditable : boolean;

    @Column()
    bio : string;
}