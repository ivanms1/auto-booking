import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Delete,
  Put,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { type User } from '@prisma/client';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { UserDecoded } from 'src/auth/user.decorator';
import type {
  UserListItem,
  UserReturn,
  UserUpdateReturn,
} from './users.service';
import { UserService } from './users.service';
import { SearchUsersDto } from './dto/search-users.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateEmailDto } from './dto/update-email.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async getUser(
    @Param('id') id: string,
    @UserDecoded() requester: User
  ): Promise<UserListItem | null> {
    return this.userService.userForRequest(id, requester.role);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async getUsers(
    @UserDecoded() requester: User,
    @Param() params: SearchUsersDto
  ): Promise<UserListItem[]> {
    return this.userService.users(params, requester.role);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async createUser(
    @UserDecoded() user: User,
    @Body() createUser: CreateUserDto
  ): Promise<UserReturn> {
    return this.userService.createUser(createUser, user);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async deleteUser(
    @Param('id') id: string,
    @UserDecoded() requestingUser: User
  ): Promise<Pick<UserReturn, 'id'> | null> {
    return this.userService.deleteUser(id, requestingUser);
  }

  @Put('update')
  @UseGuards(JwtAuthGuard)
  async addUpdateUser(
    @UserDecoded() user: User,
    @Body() updateUser: UpdateProfileDto
  ): Promise<UserUpdateReturn | null> {
    return this.userService.addUpdateUser({
      where: { id: user.id },
      data: updateUser,
    });
  }

  @Put('update-email')
  @UseGuards(JwtAuthGuard)
  async updateEmail(
    @UserDecoded() user: User,
    @Body() updateUser: UpdateEmailDto
  ): Promise<UserReturn | null> {
    return this.userService.updateEmail({
      where: { id: user.id },
      data: updateUser,
    });
  }

  @Put('password')
  @UseGuards(JwtAuthGuard)
  async updatePassword(
    @UserDecoded() user: User,
    @Body() updatePassword: UpdatePasswordDto
  ): Promise<UserReturn | null> {
    return this.userService.updatePassword({
      where: { id: user.id },
      inputData: updatePassword,
    });
  }

  @Post('upload-image')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: (_request, file, callback) => {
        const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];

        if (!allowedMimeTypes.includes(file.mimetype)) {
          callback(
            new BadRequestException(
              'Only JPEG, PNG, and WebP images are allowed.'
            ),
            false
          );
          return;
        }

        callback(null, true);
      },
    })
  )
  async uploadImage(
    @UserDecoded() user: User,
    @UploadedFile() file: Express.Multer.File | undefined
  ) {
    if (!file) {
      throw new BadRequestException('No file was uploaded.');
    }
    return this.userService.uploadImageToCloudinary(file, user);
  }
}
