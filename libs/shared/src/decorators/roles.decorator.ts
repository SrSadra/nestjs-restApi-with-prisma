/* eslint-disable prettier/prettier */
import { SetMetadata } from "@nestjs/common";


export const Role = (...roles: string[]) => SetMetadata("roles", roles); // this get allowed roles from addRoles() and set a new metadata into request header