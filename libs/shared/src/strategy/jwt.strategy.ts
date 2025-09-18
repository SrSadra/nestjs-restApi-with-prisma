/* eslint-disable prettier/prettier */
import { ConfigService } from '@nestjs/config';
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { prismaService } from '../prisma/prisma.service';
import { profileRepository } from '@app/shared/interfaces/repos/profile.repository';
import { userRepository } from '@app/shared/interfaces/repos/user.repository';
import { Request } from 'express';

// we use this strategy (jwt-passport strategy) to ensure that our user is valid (authorization)

@Injectable() // we use this decorator to use other services in our file/class (here is config service)
export class jwtStrategy extends PassportStrategy(
  Strategy,
  'jwtAuth', // if you dont put this string it will automaticly name it jwt from Strategy input . We use this name for addGuard decorator in other request controllers (like user controller here)
) {
  // private prisma : prismaService;
  constructor(
    config: ConfigService,
    // private prisma : prismaService,
    private readonly profileRep: profileRepository,
    private readonly userRep: userRepository,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          console.log('f', request.cookies.cookieSession);

          return request.cookies.cookieSession;
        },
        ExtractJwt.fromAuthHeaderAsBearerToken(), // or use as bearer
      ]),
      ignoreExpiration: false,
      secretOrKey: config.get('JWT_SECRET'),
    });
  }

  async validate(payload: any) {
    // this guard checks the token and gives us the decoded data (payload is decoded data from token)
    const profile = await this.profileRep.findByCondition({
      where: {
        user: { email: payload.email },
      },
    });
    // delete user.password;
    // profile.user. = "";
    return {
      username: profile.username,
      id: profile.id,
      bio: profile.bio,
      comments: profile.comments,
      requestedWord: profile.requestedWord,
      submittedWords: profile.submittedWords,
      user: profile.user,
      roles: profile.role,
    };
  }
}
