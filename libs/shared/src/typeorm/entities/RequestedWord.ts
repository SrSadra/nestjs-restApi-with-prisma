import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Profile } from "./Profile";
import { CommentEntity } from "./Comment";
import { ExampleEntity } from "./Example";
import { Example } from "@prisma/client";
import { TranslateEntity } from "./Translate";

@Entity({name : "requestedWord"}) // name of table 
export class RequestedWordEntity{

    @PrimaryGeneratedColumn({type : "bigint"})
    id : number;

    @Column({type: "timestamp" ,default : () => "CURRENT_TIMESTAMP" , nullable : false})
    createdAt : Date;

    @Column()
    word : string;

    @Column({ default : "NAME" })
    category: string;

    @Column()
    phonetic : string;

    @OneToMany(() => TranslateEntity, translate => translate.requestedWord, { cascade: true, eager: true })
    translates: TranslateEntity[];



    @ManyToOne(() => Profile , profile => profile.requestedWord)
    requestedBy: Profile

    // @Column({nullable : true})
    // profileId : number;

    @Column({default: "pending"})
    status: string;

}