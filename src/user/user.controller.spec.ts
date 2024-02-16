import { User } from 'typeorm/entities/User';
import { userModule } from './user.module';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { getRepositoryToken } from '@nestjs/typeorm';
import { getModelToken } from '@nestjs/mongoose';
import { userController } from './user.controller';
import { Model } from 'mongoose';
import { Repository } from 'typeorm';
// import { AppModule } from './../src/app.module';

describe('userController (e2e) test', () => {
  let testUserController: userController;
  let model: Repository<User>

  const mockRepostory = {};

  const mockUserService = {};

  beforeAll(async () => { // beforeAll bc we want to test each function just once
    const module: TestingModule = await Test.createTestingModule({ // moduleFixture is our environment for testing
      imports: [userModule],
    //   providers : [{
    //     provide : getModelToken(User.name),
    //     useValue : mockUserService
    //   }]
    }).overrideProvider(getRepositoryToken(User)).useValue(mockRepostory)
    .compile();

    testUserController = module.get<userController>(userController);
    model = module.get<Repository<User>>()


  });

//   it('/ (GET)', () => {
//     return request(app.getHttpServer())
//       .get('/')
//       .expect(200)
//       .expect('Hello World!');
//   });
  it("it should delete user" , () => {
    return request(app.getHttpServer()).delete("users/delete/:id").send({

    }).expect(201);
  })
});
