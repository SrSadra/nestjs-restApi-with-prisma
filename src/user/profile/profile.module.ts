import { TypeOrmModule } from '@nestjs/typeorm';
/* eslint-disable prettier/prettier */
import { profileController } from './profile.controller';
import { Module } from '@nestjs/common';
import { profileService } from './profile.service';
import { User } from 'typeorm/entities/User';
import { Profile } from 'typeorm/entities/Profile';

@Module({
  imports : [TypeOrmModule.forFeature([User , Profile])],
  providers: [profileService],
  controllers : [profileController]
})
export class ProfileModule {}
