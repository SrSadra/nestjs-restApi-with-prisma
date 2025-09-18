import { TypeOrmModule } from '@nestjs/typeorm';
/* eslint-disable prettier/prettier */
import { profileController } from './profile.controller';
import { Module } from '@nestjs/common';
import { profileService } from './profile.service';
import { UserEntity } from '@app/shared/typeorm/entities/User';
import { Profile } from '@app/shared/typeorm/entities/Profile';
import { profileRepository } from '@app/shared/interfaces/repos/profile.repository';
import { JwtAuthModule } from '@app/shared/strategy/JwtAuth.module';

@Module({
  imports : [TypeOrmModule.forFeature([UserEntity , Profile]) , JwtAuthModule],
  providers: [profileService , profileRepository],
  controllers : [profileController]
})
export class ProfileModule {}
