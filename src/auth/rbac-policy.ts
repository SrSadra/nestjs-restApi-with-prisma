import { RolesBuilder } from "nest-access-control"
import { Roles } from '../../libs/shared/src/enum/roles.enum';


export const rbac_policy: RolesBuilder = new RolesBuilder();


rbac_policy.grant(Roles.User)// grant is for which role we want to set its access
    .readOwn("userDetail"); // users can only read their own data
rbac_policy
  .grant(Roles.Admin)
  .extend(Roles.User) // admin extends users property
  .createAny('word') // can create any words
  .updateAny('word') // words
  .deleteAny('word') // words
  .readAny('word') // words
  .readAny('userDetail') // read any user info
  .updateAny('userDetail')
  .readAny('users')
  .readAny('events')
  .createAny('events')
  .readAny('interaction');
rbac_policy.grant(Roles.Manager)
    .extend(Roles.Admin)
    // .updateAny("user") // 
    .updateAny("admin") // 
    .readAny("admin") // read admins info
    // .read("userDetail") // admins info
    // .update() // admin update 
    // .delete() // delete user
    