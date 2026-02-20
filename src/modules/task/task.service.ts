import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from 'src/task/task.entity';
@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  getAllTasks() {
    return this.taskRepository.find({ relations: ['user'] });
  }
  findOne(id: number) {
    return this.taskRepository.findOne({ where: { id }, relations: ['user'] });
  }

  createTask(taskData: Partial<Task>) {
    const task = this.taskRepository.create(taskData);
    return { message: `Task with id ${task.id} has been created` };
  }

  async updateTask(id: number, taskData: Partial<Task>) {
    await this.taskRepository.update(id, taskData);
    return { message: `Task with id ${id} has been updated` };
  }

  async deleteTask(id: number) {
    await this.taskRepository.delete(id);
    return { message: `Task with id ${id} has been deleted` };
  }
}
