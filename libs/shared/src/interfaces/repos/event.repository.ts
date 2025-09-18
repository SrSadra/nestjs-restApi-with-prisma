import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { BaseAbstractRepository } from "../base/base.abstract.repository";
import { UserEntity } from "@app/shared/typeorm/entities/User";
import { EventsEntity } from "@app/shared/typeorm/entities/Events";

@Injectable()
export class eventRepository extends BaseAbstractRepository<EventsEntity> {
    constructor(@InjectRepository(EventsEntity) private readonly eventRep : Repository<EventsEntity>){
            super(eventRep);
    }
    

    async findOverlapEvent(event) {
        return await this.eventRep
          .createQueryBuilder('event')
          .where('event.start <= :newEnd', { newEnd: event.end })
          .andWhere('event.end >= :newStart', { newStart: event.start })
          .getOne();
    }


}