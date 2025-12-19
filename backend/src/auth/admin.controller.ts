import { Controller, Get } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('admin')
export class AdminController {
  constructor(private userService: UserService) {}

  @Get('users')
  async getAllUsers() {
    const users = this.userService.getAllUsers();
    return {
      success: true,
      count: users.length,
      data: users,
    };
  }
}
