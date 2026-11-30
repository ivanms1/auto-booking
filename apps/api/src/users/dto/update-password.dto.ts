import { MinLength, IsString } from 'class-validator';

export class UpdatePasswordDto {
  @IsString()
  @MinLength(8)
  password!: string;

  @IsString()
  @MinLength(8)
  newPassword!: string;

  @IsString()
  @MinLength(8)
  duplicatePassword!: string;
}