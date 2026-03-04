import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseIntPipe,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { createTaskDto } from './dto/create-task.dto';
import {
  markTaskAsDoneDto,
  markTaskAsPendingDto,
  updateTaskDto,
} from './dto/update-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly taskService: TaskService) {}

  @Get('/')
  getAll() {
    return this.taskService.getAllTasks();
  }

  @Get('/:id')
  getTask(@Param('id', ParseIntPipe) id: number) {
    return this.taskService.findOne(id);
  }
  @Post('/')
  createTask(@Body() body: createTaskDto) {
    return this.taskService.createTask(body);
  }

  @Patch('/:id/done')
  markTaskAsDone(
    @Body() _body: markTaskAsDoneDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.taskService.markDone(id);
  }

  @Patch('/:id/pending')
  markTaskAsPending(
    @Body() _body: markTaskAsPendingDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.taskService.markPending(id);
  }

  @Patch('/:id')
  updateTask(
    @Body() body: Partial<updateTaskDto>,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.taskService.updateTask(id, body);
  }

  @Delete('/:id')
  deleteTask(@Param('id', ParseIntPipe) id: number) {
    return this.taskService.deleteTask(id);
  }
}
