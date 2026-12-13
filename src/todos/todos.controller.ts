import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common'
import { z } from 'zod'
import { type CreateTodoDto, createTodoSchema } from './dto/create-todo.dto.js'
import { type UpdateTodoDto, updateTodoSchema } from './dto/update-todo.dto.js'
import { TodosService } from './todos.service.js'

// path parameters always arrive as strings
const idSchema = z.coerce.number().int().positive()

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  create(@Body({ schema: createTodoSchema }) createTodoDto: CreateTodoDto) {
    return this.todosService.create(createTodoDto)
  }

  @Get()
  findAll() {
    return this.todosService.findAll()
  }

  @Get(':id')
  findOne(@Param('id', { schema: idSchema }) id: number) {
    return this.todosService.findOne(id)
  }

  @Patch(':id')
  update(
    @Param('id', { schema: idSchema }) id: number,
    @Body({ schema: updateTodoSchema }) updateTodoDto: UpdateTodoDto,
  ) {
    return this.todosService.update(id, updateTodoDto)
  }

  @Delete(':id')
  remove(@Param('id', { schema: idSchema }) id: number) {
    return this.todosService.remove(id)
  }
}
