/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { profileDto } from "@app/shared/dto";
import { profileRepository } from "@app/shared/interfaces/repos/profile.repository";
import { Repository } from "typeorm";
import { Profile } from "@app/shared/typeorm/entities/Profile";
import { UserEntity } from "@app/shared/typeorm/entities/User";


@Injectable()
export class profileService {
    constructor(@InjectRepository(UserEntity) private readonly userRep : Repository<UserEntity> , private readonly profileRep : profileRepository){}


    // async createProfile(id : number , profileDt : profileDto){
    //     const user = await this.userRep.findOne({where : {id} }); // if you use find it will give us array
    //     console.log(user);
    //     const newProfile = this.profileRep.create(profileDt);
    //     const profile =  await this.profileRep.save(newProfile);
    //     user.profile = newProfile;
    //     return await this.userRep.save(user);
    // }


    async getProfile(id : number){
        return await this.profileRep.findByCondition({where : {user: {id}} , relations: ["user"]});
    }
}