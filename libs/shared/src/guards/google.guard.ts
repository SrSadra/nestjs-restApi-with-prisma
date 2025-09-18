// import { ExecutionContext } from "@nestjs/common";
// import { AuthGuard } from "@nestjs/passport";


// export class googleGuard extends AuthGuard("google") {
//     async canActivate(context: ExecutionContext) {
//         const activate = (await super.canActivate(context)) as boolean;
//         const request = context.switchToHttp().getRequest();
//         console.log("aiii");
//         await super.logIn(request);// login is default func in authGuard
//         return activate;
//     }
// }