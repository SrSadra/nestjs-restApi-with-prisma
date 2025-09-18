import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Profile } from "./Profile";
import { CommentEntity } from "./Comment";
import { ExampleEntity } from "./Example";
import { Example } from "@prisma/client";
import { WordEntity } from "./Word";
import { RequestedWordEntity } from "./RequestedWord";

@Entity({name : "translate"}) // name of table 
export class TranslateEntity{

    @PrimaryGeneratedColumn({type : "bigint"})
    id : number;


    @Column()
    translate : string;

    // @Column()
    // phonetic : string;


    @OneToMany(() => ExampleEntity, example => example.translateWord, { cascade: true, eager: true  })
    examples: ExampleEntity[];

    @ManyToOne(() => WordEntity , word => word.translates, { nullable: true })
    word: WordEntity;
    
    @ManyToOne(() => RequestedWordEntity , word => word.translates, { nullable: true })
    requestedWord: RequestedWordEntity;


}