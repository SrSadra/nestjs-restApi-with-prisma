import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Profile } from "./Profile";
import { WordEntity } from "./Word";

@Entity({name: 'comment'})
export class CommentEntity{
    @PrimaryGeneratedColumn({type : "bigint"})
    id : number;

    @Column({type: "timestamp" ,default : () => "CURRENT_TIMESTAMP" , nullable : false})
    createdAt : Date;

    @Column({default: 0})
    likes: number;

    @Column({default: 0})
    dislikes: number;

    @Column()
    comment: string;

    @ManyToOne(() => Profile , sender => sender.comments)
    sender: Profile;

    @ManyToOne(() => WordEntity , word => word.comments)
    word: WordEntity;
}