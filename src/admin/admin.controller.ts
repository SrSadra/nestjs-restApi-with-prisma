import { jwtAuthGuard } from '../../libs/shared/src/guards/index';
import {
  Controller,
  Get,
  Param,
  Req,
  ParseIntPipe,
  Put,
  UseGuards,
  Query,
  Body,
  Post,
} from '@nestjs/common';
// import { UseRoles } from "nest-access-control";
import { adminService } from './admin.service';
import { UserReq } from '@app/shared/interfaces/UserReq.interface';
import { ACGuard, UseRoles } from 'nest-access-control';
import { profilePaginationDto } from '@app/shared/dto/profilePagination.dto';
import { NewEventDto } from '@app/shared/dto/event.dto';

@UseGuards(jwtAuthGuard)
@Controller('admin')
export class adminControler {
  constructor(private readonly adminS: adminService) {}

  // @UseRoles({
  //     possession : "any",
  //     action : "read",
  //     resource : "words"
  // })
  // @UseGuards(rolesGuard)
  // @Get("/requestedword")
  // requestedWord(){
  //     return this.adminS.getRequestedWords();
  // }

  @UseGuards(ACGuard)
  @UseRoles({
    possession: 'any',
    action: 'create',
    resource: 'word',
  })
  @Put('requestword/accept/:wordId')
  async acceptWord(
    @Param('wordId', new ParseIntPipe()) wordId: number,
    @Req() req: UserReq,
  ) {
    return await this.adminS.acceptWord(wordId, req.user.id);
  }

  // @ApiResponse({
  //     description : "list of all users",
  //     schema : {
  //         type : "array",
  //         items : {
  //             type : "object",
  //             properties : {
  //                 id : {
  //                     type : "integer",
  //                     description : "this is user unique id",
  //                     example : "12"
  //                 },

  //             }
  //         }
  //     }
  // })
  // @Get("/users")
  // async getUsers(){
  //     return await this.adminS.getUsers();
  // }

  @UseGuards(ACGuard)
  @UseRoles({
    possession: 'any',
    action: 'read',
    resource: 'users',
  })
  @Get('users')
  async getAllUsers(@Query() pagination: profilePaginationDto) {
    return await this.adminS.getUsers(pagination);
  }

  @UseGuards(ACGuard)
  @UseRoles({
    possession: 'any',
    action: 'read',
    resource: 'userDetail',
  })
  @Get('user/:id')
  async getUserAllInfo(@Param('id', ParseIntPipe) userId: number) {
    console.log('dnufdiofn');

    return await this.adminS.getUserAllInfo(userId);
  }

  @UseGuards(ACGuard)
  @UseRoles({
    possession: 'any',
    action: 'read',
    resource: 'events',
  })
  @Get('events')
  async getAllAdminEvents() {
    return await this.adminS.getAllAdminEvents();
  }

  @UseGuards(ACGuard)
  @UseRoles({
    possession: 'any',
    action: 'create',
    resource: 'events',
  })
  @Post('newevent')
  async addNewEvent(@Body() newEvent: NewEventDto) {
    return await this.adminS.createNewEvent(newEvent);
  }

  @UseGuards(ACGuard)
  @UseRoles({
    possession: 'any',
    action: 'update',
    resource: 'users',
  })
  @Put('ban')
  async banUser(@Body('userId', ParseIntPipe) userId: number) {
    return await this.adminS.banUser(userId);
  }

  @UseGuards(ACGuard)
  @UseRoles({
    possession: 'any',
    action: 'read',
    resource: 'interaction',
  })
  @Get('latest')
  async getLatestInteractions() {
    console.log("yoai");
    
    return await this.adminS.getLatestInteractions();
  }
}
