import { authModule } from '../src/auth/auth.module';
import { User } from '../libs/shared/src/typeorm/entities/User';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { getRepositoryToken } from '@nestjs/typeorm';
// import { AppModule } from './../src/app.module';

describe('authController (e2e) test', () => {  // for testing we need to use seperate database in order to not dirty the real db so we create test db and we reset tables after each request to not saving duplicated data 
  let app: INestApplication;

  const mockRepostory = {};

  const dto = {
    email : "example@gamil.com",
    password : "123456test",
    firstname: "mamad",
    lastname: "testi",
}

  beforeAll(async () => { // beforeAll bc we want to test each function just once
    const moduleFixture: TestingModule = await Test.createTestingModule({ // moduleFixture is our environment for testing
      imports: [authModule],
    }).overrideProvider(getRepositoryToken(User)).useValue(mockRepostory)
    .compile();


    // app.useGlobalPipes(new ValidationPipe()); // if you have some global prefix, pipe,... you should name it event in testing
    app = moduleFixture.createNestApplication(); //creating a module if there is just one user module
    await app.init();
  });


  describe("for creating user POST auth/signup" , () => { // when everything is ok
    it("it should sign up user" , () => {
        return request(app.getHttpServer()).post("auth/signup").send(dto).expect(201); // send is for testing that object
    })

    it("it should return 400 for invalid email" , () => {
        return request(app.getHttpServer()).post("auth/signup").send({
            email : "aaaa",
            ...dto
        }).expect(400);
    })


    it("it should return 400 for invalid password" , () => {
        return request(app.getHttpServer()).post("auth/signup").send({
            password : "",
            ...dto
        }).expect(400);
    })
  })


});
