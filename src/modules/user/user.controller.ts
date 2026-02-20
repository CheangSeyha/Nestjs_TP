import {
  Get,
  Param,
  Controller,
  Post,
  Body,
  Patch,
  Delete,
} from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UserService) {}

  @Get('/')
  getAllUsers() {
    return this.userService.findAll();
  }

  @Get('/:id')
  getUser(@Param('id') userid: number) {
    return this.userService.findOne(userid);
  }

  @Post('/')
  createUser(@Body() body: createUserDto) {
    return this.userService.createUser(body);
  }

  @Patch('/:id')
  updateUser(@Param('id') userid: number, @Body() body: createUserDto) {
    return this.userService.updateUser(userid, body);
  }

  @Delete('/:id')
  deleteUser(@Param('id') userid: number) {
    return this.userService.deleteUser(userid);
  }
}
