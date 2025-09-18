import { Test, TestingModule } from "@nestjs/testing";
import { authService } from "../auth.service";
import { userRepository } from "@app/shared/interfaces/repos/user.repository";
import { profileRepository } from "@app/shared/interfaces/repos/profile.repository";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { UserEntity } from "@app/shared/typeorm/entities/User";
import { DataSource } from "typeorm";
import * as bcrypt from "bcrypt"
import { Profile } from "@app/shared/typeorm/entities/Profile";
import { Roles } from "@app/shared/enum/roles.enum";

describe('authService', () => {
    let service: authService;
    const queryRunnerMock = {
        connect: jest.fn(),
        startTransaction: jest.fn(),
        commitTransaction: jest.fn(),
        rollbackTransaction: jest.fn(),
        release: jest.fn(),
        manager: {
            save: jest.fn(),
        },
    };
    const mockUserEntity: UserEntity = {
            id: 1,
            createdAt: new Date(),
            email: "kazem@gamil.com",
            password: "hashedPass", // will normally be excluded if select:false
            firstname: "kazem",
            lastname: "kazemi",
            profile: null, // or a mocked Profile if needed
    };
    const mockProfile: Profile = {
        id: 1,
        bio: "",
        username: "",
        role: Roles.User,
        user: mockUserEntity,
        submittedWords: [],
        requestedWord: [],
        comments: []
    }
    const userRepMocked = {
        create: jest.fn().mockImplementation(dto => mockUserEntity),
        save: jest.fn().mockImplementation(mockUserEntity => Promise.resolve(mockUserEntity)),
        getUserWithPassword: jest.fn().mockImplementation((email: string) => {
            if (email === mockUserEntity.email) {
                return Promise.resolve(mockUserEntity); //return found user
            }
            return Promise.resolve(null); //return null if not found
        })
    };
    const profileRepMocked = {
        create: jest.fn().mockReturnValue(mockProfile)
    };
    const jwtMock = {
        signAsync: jest.fn().mockResolvedValue('mocked_jwt_token'),
    };

    const configMock = {
        get: jest.fn().mockReturnValue(10), // e.g. SALT_PASSWORD = 10
    };
    const dataSourceMock = {
        createQueryRunner: jest.fn().mockReturnValue(queryRunnerMock)
    }

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [authService,
                {
                    provide: JwtService,
                    useValue: jwtMock
                },
                {
                    provide: ConfigService,
                    useValue: configMock
                },
                {
                    provide: userRepository,
                    useValue: userRepMocked
                },
                {
                    provide: profileRepository,
                    useValue: profileRepMocked
                },
                {
                    provide: DataSource,
                    useValue: dataSourceMock
                }
            ]
        }).compile();
        
        service = module.get<authService>(authService);
    });

    it("signup user (type 1)", async () => {
        const signupdto = {
            firstname: "kazem",
            lastname: "kazemi",
            email: "kazem@gamil.com",
            password: "blabla"
        };

        jest.spyOn(bcrypt, "hash").mockResolvedValue("hashedPass" as never);
        // const createdUser = { ...mockUserEntity, password: "hashedPass" };
        const result = await service.signup(signupdto, 1);
        expect(userRepMocked.create).toHaveBeenCalledWith({ ...signupdto, password: "hashedPass" });
        expect(queryRunnerMock.manager.save).toHaveBeenCalledWith(UserEntity, mockUserEntity);
        expect(queryRunnerMock.manager.save).toHaveBeenCalledWith(Profile, mockProfile);
        expect(queryRunnerMock.commitTransaction).toBeCalled();
        expect(result).toEqual(mockUserEntity);
    });

    it("signin user", async () => {
        const loginDto = {
            email: "kazem@gamil.com",
            password: "blabla"
        };
        jest.spyOn(bcrypt, "compare").mockResolvedValue(true as never);

        const result = await service.signIn(loginDto);

        expect(userRepMocked.getUserWithPassword).toHaveBeenCalledWith(loginDto.email);
        expect(bcrypt.compare).toHaveBeenCalledWith(loginDto.password, mockUserEntity.password);
        expect(jwtMock.signAsync).toHaveBeenCalledWith({ id: mockUserEntity.id, email: mockUserEntity.email },expect.any(Object)); //anything such as secret will be match with this 

        expect(result).toEqual("mocked_jwt_token");
    })

})
