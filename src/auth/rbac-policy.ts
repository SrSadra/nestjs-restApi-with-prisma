/* eslint-disable prettier/prettier */
import { RolesBuilder } from "nest-access-control"
import { Roles } from './enum/roles.enum';


export const rbac_policy = new RolesBuilder();


rbac_policy.grant(Roles.User)// grant is for which role we want to set its access
    .readOwn() // users can only read their own data
.grant(Roles.Admin)
    .extend(Roles.User)// admin extends users property
    .createAny("words...") // can create any words
    .updateAny() // words
    .deleteAny("delete-word") // words
    .readAny() // read any user info
.grant(Roles.Manager)
    .extend(Roles.Admin)
    .read() // admins info
    .update() // admin update 
    .delete() // delete user
    