import { HttpStatus } from '@nestjs/common';
/* eslint-disable prettier/prettier */
import { HttpException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { updateDto } from "@app/shared/dto";
import { Repository } from "typeorm";
import { UserEntity } from "@app/shared/typeorm/entities/User";


@Injectable()
export class userService {
    constructor(@InjectRepository(UserEntity) private readonly userRep : Repository<UserEntity>){}

    async updateUser(id : number , updateDto : updateDto){
        const user = await this.userRep.find({where : {email : updateDto.email}});
        if (user){
            return new HttpException("email has been taken" , HttpStatus.FORBIDDEN);
        }
        return await this.userRep.update({id} , {...updateDto}); // if we have new property it will automaticly update it
    }

    async deleteUser(id : number){
        return await this.userRep.delete({id});
    }


    async getUser(id : number){// mysql
        return await this.userRep.findOne({where : {id} , relations : ["profile"]}); // by default user realtion parameters not be shown but if we use relation & pass the name of that parameter it will show it as return
    }

    // logOut(){

    // }
}

