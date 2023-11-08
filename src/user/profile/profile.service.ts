/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { profileDto } from "src/dto";
import { Repository } from "typeorm";
import { Profile } from "typeorm/entities/Profile";
import { User } from "typeorm/entities/User";


@Injectable()
export class profileService {
    constructor(@InjectRepository(User) private readonly userRep : Repository<User> , @InjectRepository(Profile) private readonly profileRep : Repository<Profile>){}


    async createProfile(id : number , profileDt : profileDto){
        const user = await this.userRep.findOne({where : {id} }); // if you use find it will give us array
        console.log(user);
        const newProfile = this.profileRep.create(profileDt);
        const profile =  await this.profileRep.save(newProfile);
        user.profile = newProfile;
        return await this.userRep.save(user);
    }
}