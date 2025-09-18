import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { BaseAbstractRepository } from "../base/base.abstract.repository";
import { WordEntity } from "@app/shared/typeorm/entities/Word";
import { RequestedWordEntity } from "@app/shared/typeorm/entities/RequestedWord";

@Injectable()
export class reqWordRepository extends BaseAbstractRepository<RequestedWordEntity> {
    constructor(@InjectRepository(RequestedWordEntity) private readonly reqWordRep : Repository<RequestedWordEntity>){
            super(reqWordRep);
        }

    async findandcount(where : any, skip: number , limit: number){
        return await this.reqWordRep.findAndCount({
            where,
            relations: {
              translates: true,
              requestedBy: true,
            },
            order: {
              createdAt: "DESC",
            },
            skip,
            take: limit,
          });
    }

}