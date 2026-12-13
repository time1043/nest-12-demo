import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common'
import { z } from 'zod'
import { TodosService } from './todos.service.js'
import { CreateTodoDto } from './dto/create-todo.dto.js'
import { UpdateTodoDto } from './dto/update-todo.dto.js'

// path parameters always arrive as strings
const idSchema = z.coerce.number().int().positive()

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  create(@Body() createTodoDto: CreateTodoDto) {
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
    @Body() updateTodoDto: UpdateTodoDto,
  ) {
    return this.todosService.update(id, updateTodoDto)
  }

  @Delete(':id')
  remove(@Param('id', { schema: idSchema }) id: number) {
    return this.todosService.remove(id)
  }
}
