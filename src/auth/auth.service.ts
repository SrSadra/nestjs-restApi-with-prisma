import { ConfigService } from '@nestjs/config';
import { ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { dto } from '@app/shared/dto';
import * as bcrypt from "bcrypt"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { JwtService } from '@nestjs/jwt';
import { UserEntity } from '../../libs/shared/src/typeorm/entities/User';
import { DataSource, Repository } from 'typeorm';
import { authLoginDto } from '@app/shared/dto/authLogin.dto';
import { profileRepository } from '@app/shared/interfaces/repos/profile.repository';
import { Profile } from '@app/shared/typeorm/entities/Profile';
import { userRepository } from '@app/shared/interfaces/repos/user.repository';



@Injectable()// we use this injectable to import other services in this class constructor
export class authService{
    // config: ConfigService;
    constructor(private readonly jwt : JwtService , private readonly config : ConfigService , private readonly userRep : userRepository,
    private readonly profileRep : profileRepository,
    private readonly dataSource : DataSource
){} // last one is for using mysql functionality inside servises (see modules also)

    async signup(dto : dto , type : number){// if we dont use try catch it will give us internal error that is not good error handling . (for exm if user try to make same acount twice)
        let user: UserEntity;
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const password = dto.password;
            const size: number = Number(this.config.get("SALT_PASSWORD"));
            const hash = await bcrypt.hash(password , size);
            const data =  {
                email : dto.email,
                password : hash,
                firstname : dto.firstname,
                lastname : dto.lastname
            }

            // if (type == 0){
                user = this.userRep.create(data);            
                await queryRunner.manager.save(UserEntity , user);
                const profile = this.profileRep.create({
                    user: user,
                    bio: ""
                });
                // profile.role = "ADMIN";
                await queryRunner.manager.save(Profile , profile);
                await queryRunner.commitTransaction();  
                return user;
                // return await this.jwtSign(user.email , user.id);
            // }
            // else if (type == 1){
            //     user = this.userRep.create(data);
            //     return await this.userRep.save(user);
            // }
        }catch(error){
            queryRunner.rollbackTransaction();
            if (error instanceof PrismaClientKnownRequestError){
                if (error.code == 'P2002'){
                    throw new ForbiddenException("credential has taken");
                }
            }
            throw error;
        }finally{
            queryRunner.release();
        }
        
    }

    async signIn(dt: authLoginDto){
        const user = await this.userRep.getUserWithPassword(dt.email);


        if (!user){
            throw new UnauthorizedException("credential incorrect");
        }
        console.log(user , "daim");
        
        const result = await bcrypt.compare(dt.password , user.password);
        console.log(result);
        
        if (!result){
            throw new UnauthorizedException("Password incorrect");
        }
        return this.jwtSign(user.email , user.id);

    }


    async validateUser({email , name} : {email : string , name : string}) : Promise<UserEntity>{
        console.log(email);
        const user = await this.userRep.findByCondition({ // if you call (find) it throws an array!
            where: {email}
        })
        console.log(user);
        if (!user){
            console.log("alo");
            // user = await this.signup({email : email , password : "000" , firstname : name} , 1);
        }
        console.log("alo2");
        // console.log("user id is" ,user[0].id);
        // this.jwtSign(email , user.id);
        // return await this.jwtSign(email , user.id);
        return user;
    }


    async jwtSign(email : string , userId : number): Promise<string>{
        const payload = {id : userId , email}//id sub
        return await this.jwt.signAsync(payload ,{
            expiresIn : 60 * 60 * 10000 * 24,
            secret : this.config.get("JWT_SECRET")
        });
    }
}