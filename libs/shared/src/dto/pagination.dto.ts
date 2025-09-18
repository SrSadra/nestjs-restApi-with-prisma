import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsString, Min } from "class-validator";

export class PaginationDto {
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
    @IsString()
    category?: string;


    constructor() {
        this.page = this.page ?? 1;
        this.limit = this.limit ?? 10;
        this.search = this.search ?? "";
        this.category = this.category ?? "";
    }
  }


