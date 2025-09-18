import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Profile } from "./Profile";
import { CommentEntity } from "./Comment";
import { ExampleEntity } from "./Example";
import { Example } from "@prisma/client";
import { TranslateEntity } from "./Translate";

@Entity({name : "word"}) // name of table 
export class WordEntity{

    @PrimaryGeneratedColumn({type : "bigint"})
    id : number;

    @Column()
    createdAt : Date;

    @Column()
    word : string;

    @Column()
    phonetic : string;

    @Column({ default : "NAME" })
    category: string;

    @OneToMany(() => TranslateEntity , translate => translate.word)
    translates : TranslateEntity[];

    // @OneToMany(() => ExampleEntity , example => example.word)
    // examples : ExampleEntity[];

    @OneToMany(() => CommentEntity , comment => comment.word, {cascade: true})
    comments : CommentEntity[];

    @ManyToOne(() => Profile , profile => profile.submittedWords)
    submittedBy: Profile

    @Column({nullable : true})
    profileId : number;

    @Column({default: true})
    isAvailable: boolean;

}