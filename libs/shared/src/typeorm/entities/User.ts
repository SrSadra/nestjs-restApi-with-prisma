import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Profile } from "./Profile";

@Entity({name : "users"}) // name of table 
export class UserEntity{

    @PrimaryGeneratedColumn({type : "bigint"})
    id : number;

    @Column({type: "timestamp" ,default : () => "CURRENT_TIMESTAMP" , nullable : false})
    createdAt : Date;

    @Column({unique : true})
    email : string;

    @Column({select: false})
    password : string;

    // @Column({nullable : true , unique : true}) // this column can be null
    // username : string;

    @Column({nullable : true})
    firstname : string;
    @Column({nullable : true})
    lastname : string;


    @OneToOne(() => Profile , profile => profile.user )
    profile : Profile;
}