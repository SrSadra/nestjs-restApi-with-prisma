import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { BaseAbstractRepository } from "../base/base.abstract.repository";
import { UserEntity } from "@app/shared/typeorm/entities/User";

@Injectable()
export class userRepository extends BaseAbstractRepository<UserEntity> {
    constructor(@InjectRepository(UserEntity) private readonly userRep : Repository<UserEntity>){
            super(userRep);
        }


    async getUserWithPassword(email: string){
        return await this.userRep
        .createQueryBuilder('user')
        .addSelect('user.password') // include excluded field
        .where('user.email = :email', { email })
        .getOne();
    }

}