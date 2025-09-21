// /* eslint-disable prettier/prettier */
// import { PrismaClient } from '@prisma/client';
// import { faker} from "@faker-js/faker"
// import * as bcrypt from "bcrypt"
// import { Roles } from '../libs/shared/src/enum/roles.enum';
// import { ConfigService } from '@nestjs/config';

// const prisma = new PrismaClient();
// const config = new ConfigService();

// const fakerUser = () : any => ({
//     email : faker.internet.email(),
//     password : faker.internet.password()
// })

// async function main(){
    
//     // const fakerRounds = 10;
//     // console.log('Seeding...');
//     //     /// --------- Users ---------------
//     // for (let i = 0; i < fakerRounds; i++) {
//     //     await prisma.user.create({ data: fakerUser() });
//     // }
//     const password : string = config.get("MY_PASSWORD");
//     const size: number = Number(config.get("SALT_PASSWORD"));
//     const hash = await bcrypt.hash(password , size);
//     await prisma.user.create({
//         data : {
//             username : "srsadra",
//             firstname : "sadra",
//             lastname : "sr",
//             email : config.get("MY_EMAIL"),
//             passwrod : hash,
//             role : Roles.Manager
//         }
//     })
//     console.log("admin created");
// }

// main().catch((e) => {
//     console.log(e);
// }).finally(async () => {
//     await prisma.$disconnect();
// });
