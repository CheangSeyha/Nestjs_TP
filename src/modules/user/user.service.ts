import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  findAll() {
    return this.userRepository.find({ relations: ['tasks'] });
  }

  findOne(id: number) {
    return this.userRepository.findOne({ where: { id }, relations: ['tasks'] });
  }

  createUser(userData: Partial<User>) {
    const user = this.userRepository.create(userData);
    return this.userRepository.save(user);
  }

  async updateUser(id: number, userData: Partial<User>) {
    await this.userRepository.update(id, userData);
    return {
      message: `User with id ${id} has been updated`,
      user: await this.findOne(id),
    };
  }

  async deleteUser(id: number) {
    await this.userRepository.delete(id);
    return {
      message: `User with id ${id} has been deleted`,
      user: await this.findOne(id),
    };
  }
}
