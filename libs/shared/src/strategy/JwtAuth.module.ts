import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Profile } from "@app/shared/typeorm/entities/Profile";
import { UserEntity } from "@app/shared/typeorm/entities/User";
import { jwtStrategy } from "./jwt.strategy";
import { userRepository } from "@app/shared/interfaces/repos/user.repository";
import { profileRepository } from "@app/shared/interfaces/repos/profile.repository";

@Module({
    imports:[TypeOrmModule.forFeature([UserEntity , Profile])],
    providers: [jwtStrategy , userRepository , profileRepository],
    exports : [jwtStrategy]
})
export class JwtAuthModule{

}