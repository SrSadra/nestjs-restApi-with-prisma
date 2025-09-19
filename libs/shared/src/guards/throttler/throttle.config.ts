// import { Injectable } from "@nestjs/common";
// import { ConfigModule } from "@nestjs/config";
// import { ThrottlerModuleOptions, ThrottlerOptionsFactory } from "@nestjs/throttler";


// @Injectable()
// export class ThrottlerConfig implements ThrottlerOptionsFactory {
//     constructor(private readonly configModule : ConfigModule){}

//     ThrottlerOption() : ThrottlerModuleOptions  {
//         return {
//             ...this.configService.get<ThrottlerModuleOptions>('throttler'),
//             storage: new throttlemo(
//               this.configService.get<RedisOptions>('redis'),
//             ),
//         }
//     }
// }