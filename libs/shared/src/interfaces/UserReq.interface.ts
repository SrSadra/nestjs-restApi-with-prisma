import { Request } from "express";
import { UserEntity } from "@app/shared/typeorm/entities/User";

export interface UserReq extends Request {
    user: UserEntity;
}