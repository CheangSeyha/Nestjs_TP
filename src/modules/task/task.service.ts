import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from 'src/task/task.entity';
import { User } from 'src/user/user.entity';
@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  getAllTasks() {
    return this.taskRepository.find({ relations: ['user'] });
  }
  findOne(id: number) {
    return this.taskRepository.findOne({ where: { id }, relations: ['user'] });
  }

  async createTask(taskData: Partial<Task> & { userId: number }) {
    const user = await this.userRepository.findOne({
      where: { id: taskData.userId },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const task = this.taskRepository.create({ ...taskData, user });
    const saved = await this.taskRepository.save(task);
    return {
      message: `Task with id ${saved.id} has been created`,
      task: saved,
    };
  }

  async updateTask(id: number, taskData: Partial<Task>) {
    await this.taskRepository.update(id, taskData);
    return {
      message: `Task with id ${id} has been updated`,
      task: await this.findOne(id),
    };
  }

  async markDone(id: number) {
    return this.updateTask(id, { completedAt: new Date() });
  }

  async markPending(id: number) {
    return this.updateTask(id, { completedAt: undefined });
  }

  async deleteTask(id: number) {
    await this.taskRepository.delete(id);
    return {
      message: `Task with id ${id} has been deleted`,
      task: await this.findOne(id),
    };
  }
}
