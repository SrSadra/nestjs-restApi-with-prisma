import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { BaseAbstractRepository } from "../base/base.abstract.repository";
import { UserEntity } from "@app/shared/typeorm/entities/User";
import { EventsEntity } from "@app/shared/typeorm/entities/Events";
import { CommentEntity } from "@app/shared/typeorm/entities/Comment";

@Injectable()
export class commentRepository extends BaseAbstractRepository<CommentEntity> {
    constructor(@InjectRepository(CommentEntity) private readonly commentRep : Repository<CommentEntity>){
            super(commentRep);
    }
    




}