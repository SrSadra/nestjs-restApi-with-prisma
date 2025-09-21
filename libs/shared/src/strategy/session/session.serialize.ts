// import { Injectable } from "@nestjs/common";
// import { PassportSerializer } from "@nestjs/passport";
// import { prismaService } from "@app/shared/prisma/prisma.service";

// @Injectable()
// export class SessionSerialize extends PassportSerializer {
//     constructor(private readonly prismaSer : prismaService){
//         super();
//     }

//     serializeUser(user: any, done: Function) {
//         done(null , {id : user.id});
//     }

//     deserializeUser(payload: any, done: Function) {
//         const user = this.prismaSer.user.findFirst({where : { id : payload.id}}); 
//         done(null , user); // you can serialize just id into session db but deserialize (extract) the entire user
//     }
// }