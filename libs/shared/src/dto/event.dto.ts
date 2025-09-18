import { IsString } from "class-validator";

export class NewEventDto {
  // @ApiPropertyOptional({ default: 1, description: "Page number" })
  @IsString()
  title: string;

  // @ApiPropertyOptional({ default: 10, description: "Items per page" })
  @IsString()
  start: Date;

  // @ApiPropertyOptional({ default: 10, description: "Items per page" })
  @IsString()
  end: Date;
}