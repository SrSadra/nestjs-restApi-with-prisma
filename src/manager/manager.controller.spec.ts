import { managerService } from './manager.service';
/* eslint-disable prettier/prettier */

import { Test, TestingModule } from "@nestjs/testing";
import { Request } from "express";
import { managerController } from "./manager.controller"
import { Roles } from './../auth/enum/roles.enum';


describe("ManagerController" , () => {
    let controller: managerController;

    const requestMock = {} as unknown as Request // we first defined it as unknown bc we want to populate reqestMock and request has lots of parameters to be initilized
    const responseMock = {} as unknown as Response

    beforeEach(async ()=> { // this method must be called before other functions (like hook)
        const module : TestingModule = await Test.createTestingModule({
            controllers : [managerController],
            providers : [managerService, // this is fake managerService in order to test just managercontroller
            ] 
        }).compile();

        controller = module.get<managerController>(managerController); // this get method looks for that instance and give us that controller
    })

    it("should be defined" , () => {
        expect(controller).toBeDefined();
    })

    it("should promote user" , ()=> { // for tasting promoteUser

        const dto = {email : "mamad@gmail.com"};
        expect(controller.promoteUser(dto.email)).toEqual({ 
            role: Roles.Admin,
            ...dto
        })
    })

    it("it should demote user" , () => {
        const dto = {email : "karim@gmail.com"}
        expect(controller.demoteAdmin(dto.email)).toEqual({
            role : Roles.User,
            ...dto
        })
    })
})


// describe("promoteUser" , () => {
    
// })