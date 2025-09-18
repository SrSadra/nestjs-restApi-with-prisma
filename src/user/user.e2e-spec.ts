import { User } from '@app/shared/typeorm/entities/User';
import { userModule } from './user.module';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { getRepositoryToken } from '@nestjs/typeorm';
import { getModelToken } from '@nestjs/mongoose';
// import { AppModule } from './../src/app.module';

describe('userController (e2e) test', () => {
  let app: INestApplication;

  const mockRepostory = {};

  const mockUserService = {};

  beforeAll(async () => { // beforeAll bc we want to test each function just once
    const moduleFixture: TestingModule = await Test.createTestingModule({ // moduleFixture is our environment for testing
      imports: [userModule],
    //   providers : [{
    //     provide : getModelToken(User.name),
    //     useValue : mockUserService
    //   }]
    }).overrideProvider(getRepositoryToken(User)).useValue(mockRepostory)
    .compile();

    app = moduleFixture.createNestApplication(); //creating a module if there is just one user module
    await app.init();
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
