/* eslint-disable prettier/prettier */
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Profile } from "./Profile";

@Entity({name : "users"}) // name of table 
export class User{

    @PrimaryGeneratedColumn({type : "bigint"})
    id : number;

    @Column({type: "timestamp" ,default : () => "CURRENT_TIMESTAMP" , nullable : false})
    createdAt : Date;

    @Column({unique : true})
    email : string;

    @Column()
    password : string;

    @Column({nullable : true , unique : true}) // this column can be null
    username : string;

    @Column({nullable : true})
    firstname : string;
    @Column({nullable : true})
    lastname : string;

    @Column({default : "USER"})
    role : string;

    @OneToOne(() => Profile)
    @JoinColumn()
    profile : Profile;
}