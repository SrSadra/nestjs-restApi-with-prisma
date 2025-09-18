// /* eslint-disable prettier/prettier */
// import { Logger } from '@nestjs/common';
// import { Injectable } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import { Request, Response } from 'express';
// import { Model } from 'mongoose';
// import { ErrDocument, LogDocument } from './schema/logger.schema';

// @Injectable()
// export class LoggerService {
//     constructor(@InjectModel("Log") private readonly LogModel : Model<LogDocument> , @InjectModel("Err") private readonly ErrModel : Model<ErrDocument>){} // inject model name comes from module forFeature
    
//     async getInfo(req : Request , res : Response){
//         const logger = new Logger("HTTP");
//         const {ip , method , originalUrl} = req;
//         const userAgent = req.get("user-agent") || "";
//         const {statusCode} = res;
//         const contentLength = res.get("content-length");
//         const massage = `${method} ${originalUrl} ${statusCode} ${contentLength} - ${userAgent}`
//         logger.log(massage);
//         await this.LogModel.create({massage , ip , method , type : "Log"}); // this is equal to new Log and then Log.save()  (see https://masteringjs.io/tutorials/mongoose/create)
//         console.log(ip);
        
//     }


//     async getError(req : Request , res : Response , err : string){
//         const logger = new Logger("HTTP");
//         const {ip , method , originalUrl} = req;
//         const userAgent = req.get("user-agent") || "";
//         const {statusCode} = res;
//         const contentLength = res.get("content-length");
//         const massage = `${method} ${originalUrl} ${statusCode} ${contentLength} - ${userAgent}`
//         logger.error(massage);
//         await this.ErrModel.create({massage , ip , method , type : "Error" , errMassage : err})
//     }
// }
