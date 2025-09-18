// /* eslint-disable prettier/prettier */
// import { JwtService } from '@nestjs/jwt';
// import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
// import { ConfigService } from '@nestjs/config';
// import { Request } from 'express';

// @Injectable()
// export class payloadGuard implements CanActivate {
//     constructor(private jwtService : JwtService , private config: ConfigService){}

//     async canActivate(context: ExecutionContext): Promise<boolean> {
//         try{
//             const request = context.switchToHttp().getRequest();
//             const token = this.extractTokenFromHeader(request);
//             if (!token){
//                 throw new UnauthorizedException();
//             }
//             const payload: {id: number , email : string} = await this.jwtService.verify(
//                 token , 
//                 {
//                     secret : this.config.get("JWT_SECRET")
//                 }
//             )
//             request["user"] = payload;

//             return true;

//         }catch (err){
//             throw new UnauthorizedException();
//         }
//     }


//     private extractTokenFromHeader(request: Request): string | undefined {
//         const auth : string | string[] = request.headers.authorazation;
//         let [type , token] = ["", ""];
//         if (auth instanceof String){
//             [type, token] = auth.split(' ') ?? []; // authorization can have another name
//         }
//         return type === 'Bearer' ? token : undefined;
//     }
// }