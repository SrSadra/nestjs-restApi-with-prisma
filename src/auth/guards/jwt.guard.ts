/* eslint-disable prettier/prettier */
import { AuthGuard } from '@nestjs/passport';



export class jwtAuthGuard extends AuthGuard("jwtAuth"){
    constructor(){
        super();
    }
}