import { TranslateEntity } from './Translate';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { WordEntity } from "./Word";

@Entity({name : "example"}) // name of table 
export class ExampleEntity{

    @PrimaryGeneratedColumn({type : "bigint"})
    id : number;


    @Column()
    sentence : string; // example purely

    @Column({nullable: true})
    sentenceTrans : string;

    @ManyToOne(() => TranslateEntity, translate => translate.examples, { nullable: false, onDelete: 'CASCADE' })
    translateWord: TranslateEntity;
    // @ManyToOne(() => WordEntity , word => word.examples , {nullable: true , onDelete: 'SET NULL'}) // can change??
    // word: WordEntity;
}