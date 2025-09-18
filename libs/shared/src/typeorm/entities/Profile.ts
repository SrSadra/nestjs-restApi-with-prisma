import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { UserEntity } from "./User";
import { WordEntity } from "./Word";
import { CommentEntity } from "./Comment";
import { RequestedWordEntity } from "./RequestedWord";

@Entity({name : "profiles"})
export class Profile {
    @PrimaryGeneratedColumn({type:"bigint"})
    id : number;
    
    // @Column({type:"boolean" , default : true})
    // isEditable : boolean;

    @Column({nullable: true})
    bio : string;

    @Column({nullable : true})
    username : string;

    @Column({default : "USER"})
    role : string;

    @OneToOne(() => UserEntity , user => user.profile , {cascade: true})
    @JoinColumn()
    user: UserEntity;

    @OneToMany(() => WordEntity , word => word.submittedBy)
    submittedWords: WordEntity[];

    @OneToMany(() => RequestedWordEntity , word => word.requestedBy, {cascade: true})
    requestedWord: RequestedWordEntity[];

    @OneToMany(() => CommentEntity , comment => comment.sender)
    comments: CommentEntity[];
}