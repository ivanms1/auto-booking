import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min
} from 'class-validator';

export class UpdateProfileDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  location!: string;

  @IsString()
  @IsNotEmpty()
  address1!: string;

  @IsInt()
  @Min(1)
  zipCode!: number;

  @IsOptional()
  @IsString()
  address2?: string;
}