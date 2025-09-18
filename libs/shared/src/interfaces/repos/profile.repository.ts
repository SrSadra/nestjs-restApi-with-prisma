import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { BaseAbstractRepository } from "../base/base.abstract.repository";
import { Profile } from "@app/shared/typeorm/entities/Profile";
import { Roles } from "@app/shared/enum/roles.enum";

@Injectable()
export class profileRepository extends BaseAbstractRepository<Profile> {
    constructor(@InjectRepository(Profile) private readonly profileRep : Repository<Profile>){
        super(profileRep);
        }

    async getPeginatedProfile(role: Roles, page: number, limit: number, search: string) {
    page = page ?? 1;
    limit = limit ?? 10;
    search = search ?? "";
    role = role ?? Roles.User;
    const skip = (page - 1) * limit;

    const qb = this.profileRep.createQueryBuilder("profile")
        .leftJoinAndSelect("profile.user", "user")
        .select([
            // Select only specific columns
            "profile.username",
            "profile.id",
            // Do NOT include profile.bio
            "user.id",
            "user.email",
            "profile.role",
            "user.createdAt" // Do NOT include user.lastName
        ])
        .skip(skip)
        .take(limit)
        .orderBy("user.createdAt", "DESC");

        // Add dynamic filters
        if (search && search.trim()) {
            qb.andWhere("profile.username ILIKE :search", { search: `%${search.trim()}%` });
        }

        if (role) {
            qb.andWhere("profile.role = :role", { role });
        }

        const [data, total] = await qb.getManyAndCount();
        const totalPages = Math.ceil(total / limit);

        return {
            data,
            total,
            page,
            limit,
            totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1,
        };
    }
}