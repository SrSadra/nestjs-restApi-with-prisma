import { Type } from "class-transformer";
import { IsEnum, IsNumber, IsOptional, IsString, Min } from "class-validator";
import { Roles } from "@app/shared/enum/roles.enum";

export class profilePaginationDto {
        // @ApiPropertyOptional({ default: 1, description: "Page number" })
        @IsOptional()
        @Type(() => Number)
        @IsNumber()
        @Min(1)
        page?: number;
      
        // @ApiPropertyOptional({ default: 10, description: "Items per page" })
        @IsOptional()
        @Type(() => Number)
        @IsNumber()
        @Min(1)
        limit?: number;
      
        // @ApiPropertyOptional({ description: "Search term for word" })
        @IsOptional()
        @IsString()
        search?: string;
      
        // @ApiPropertyOptional({ description: "Filter by category" })
        @IsOptional()
        @IsEnum(Roles)
        role?: Roles;
    
    
        constructor() {
            this.page = this.page ?? 1;
            this.limit = this.limit ?? 10;
            this.search = this.search ?? "";
            this.role = this.role ?? Roles.User;
        }
}