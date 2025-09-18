import { Test, TestingModule } from "@nestjs/testing"
import { authService } from "../auth.service"
import { authController } from "../auth.controller"
import { UserEntity } from "@app/shared/typeorm/entities/User";
import { Response } from "express";
import { ForbiddenException, UnauthorizedException } from "@nestjs/common";

describe('user controller', () => {
    let controller: authController;
    const mockUserEntity: UserEntity = {
        id: 1,
        createdAt: new Date(),
        email: "kazem@gamil.com",
        password: "hashed_password", // will normally be excluded if select:false
        firstname: "kazem",
        lastname: "kazemi",
        profile: null, // or a mocked Profile if needed
    };
    const authServiceMock = {
        signup: jest.fn().mockResolvedValue(mockUserEntity), // Whenever authService.signup() is called (with any arguments), just resolve with mockUserEntity
        signIn: jest.fn()
    };
    const resMock: Partial<Response> = { // response mock
        cookie: jest.fn(),
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    };


    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [authService],
            controllers: [authController]
        }).overrideProvider(authService).useValue(authServiceMock).compile();

        controller = module.get<authController>(authController);
        jest.clearAllMocks(); // clear all jest mock before each test so it doesnt conflict with each other (specialy login wrong/correct login)
    });

    it("render authController", () => {
        expect(controller).toBeDefined();
    });

    it("signup user", async () => {
        const signupdto = {
            firstname: "kazem",
            lastname: "kazemi",
            email: "kazem@gamil.com",
            password: "blabla"
        }

        const result = await controller.signUp(signupdto)
        expect(result).toEqual({ msg: "user created", data: mockUserEntity });
        expect(authServiceMock.signup).toHaveBeenCalled();
    });

    it("login user", async () => {
        const loginDto = {
            email: "kazem@gamil.com",
            password: "blabla"
        };
        authServiceMock.signIn.mockResolvedValue('mocked_jwt_token')

        const result = await controller.signIn(loginDto, resMock as Response);

        expect(authServiceMock.signIn).toHaveBeenCalledWith(loginDto);
        expect(resMock.cookie).toHaveBeenCalledWith('cookieSession',
            'mocked_jwt_token', expect.objectContaining({
                maxAge: expect.any(Number),
                httpOnly: true,
            }));
        expect(result).toEqual({ token: 'mocked_jwt_token' });
    });

    it("invalid credential for login", async () => {
        authServiceMock.signIn.mockRejectedValue(new UnauthorizedException('Invalid'));
        const loginDto = {
            email: "kazem@gamil.com",
            password: "wronggg"
        };


        await controller.signIn(loginDto, resMock as Response);

        expect(resMock.cookie).not.toHaveBeenCalled();
        expect(resMock.status).toHaveBeenCalledWith(401);
        expect(resMock.json).toHaveBeenCalledWith({
            message: expect.any(UnauthorizedException),
        });
    })


})
